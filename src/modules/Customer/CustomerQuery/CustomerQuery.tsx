import  { useState } from "react";
import {
  MessageSquare,
  Star,
  AlertCircle,
  Search,
  Filter,
  Send,
} from "lucide-react";
import { complaint, question, review } from "./config/constants";
import { IQuestion } from "./config/types";

const CustomerQuery = () => {
  const [activeTab, setActiveTab] = useState("questions");
  const [searchTerm, setSearchTerm] = useState("");
  const [replyText, setReplyText] = useState("");
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);

  const [questions, setQuestions] = useState<IQuestion[]>(question);

  const [reviews, setReviews] = useState<
    {
      id: number;
      customerName: string;
      review: string;
      product: string;
      rating: number;
      date: string;
      helpful: number;
      replies: { id: number; author: string; text: string; date: string }[];
    }[]
  >(review);

  const [complaints, setComplaints] = useState(complaint);

  const handleReply = (id: number) => {
    setActiveReplyId(id.toString());
    setReplyText("");
  };

  const submitReply = (
    id: number,
    type: "question" | "review" | "complaint"
  ) => {
    if (!replyText.trim()) return;

    const newReply = {
      id: Date.now(),
      author: "Support Team",
      text: replyText,
      date: new Date().toISOString().split("T")[0],
    };

    if (type === "question") {
      setQuestions(
        questions.map((q) => {
          if (q.id === id) {
            return {
              ...q,
              status: "answered",
              replies: [...q.replies, newReply],
            };
          }
          return q;
        })
      );
    } else if (type === "review") {
      setReviews(
        reviews.map((r) => {
          if (r.id === id) {
            return {
              ...r,
              replies: [...r.replies, newReply],
            };
          }
          return r;
        })
      );
    } else if (type === "complaint") {
      setComplaints(
        complaints.map((c) => {
          if (c.id === id) {
            return {
              ...c,
              status: "in-progress",
              replies: [...c.replies, newReply],
            };
          }
          return c;
        })
      );
    }

    setReplyText("");
    setActiveReplyId(null);
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  const getStatusColor = (
    status: "pending" | "in-progress" | "resolved" | "answered"
  ) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      "in-progress": "bg-blue-100 text-blue-800",
      resolved: "bg-green-100 text-green-800",
      answered: "bg-green-100 text-green-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getPriorityColor = (priority: "high" | "medium" | "low") => {
    const colors = {
      high: "bg-red-100 text-red-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-blue-100 text-blue-800",
    };
    return colors[priority] || "bg-gray-100 text-gray-800";
  };

  const ReplyForm = ({ onSubmit }: { onSubmit: () => void }) => (
    <div className="mt-3 flex items-center space-x-2">
      <input
        type="text"
        value={replyText}
        onChange={(e) => setReplyText(e.target.value)}
        placeholder="Type your reply..."
        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
      <button
        onClick={onSubmit}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
      >
        <Send className="w-4 h-4" />
        <span>Send</span>
      </button>
    </div>
  );

  const RepliesList = ({ replies }: { replies: any[] }) => (
    <div className="mt-3 space-y-2">
      {replies.map((reply) => (
        <div key={reply.id} className="bg-gray-50 rounded-lg p-3">
          <div className="flex justify-between items-start">
            <span className="font-medium text-sm text-blue-600">
              {reply.author}
            </span>
            <span className="text-xs text-gray-500">{reply.date}</span>
          </div>
          <p className="mt-1 text-sm text-gray-600">{reply.text}</p>
        </div>
      ))}
    </div>
  );

  const tabs = [
    {
      id: "questions",
      label: "Questions",
      icon: MessageSquare,
      count: questions.length,
    },
    { id: "reviews", label: "Reviews", icon: Star, count: reviews.length },
    {
      id: "complaints",
      label: "Complaints",
      icon: AlertCircle,
      count: complaints.length,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm">
          {/* Header */}
          <div className="border-b border-gray-200">
            <div className="p-6">
              <h1 className="text-2xl font-semibold text-gray-900">
                Customer Queries
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage and respond to customer questions, reviews, and
                complaints
              </p>
            </div>

            {/* Search and Filter Bar */}
            <div className="px-6 pb-4 flex space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by customer name or product..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Filter className="w-5 h-5 text-gray-400 mr-2" />
                <span>Filter</span>
              </button>
            </div>

            {/* Tabs */}
            <div className="px-6">
              <nav className="flex space-x-4" aria-label="Tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                      activeTab === tab.id
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    <tab.icon className="w-5 h-5 mr-2" />
                    {tab.label}
                    <span className="ml-2 bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                      {tab.count}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === "questions" && (
              <div className="space-y-4">
                {questions.map((q) => (
                  <div
                    key={q.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {q.customerName}
                        </h3>
                        <p className="mt-1 text-gray-600">{q.question}</p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                          q.status
                        )}`}
                      >
                        {q.status}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-gray-500">
                      <span className="font-medium text-gray-900">
                        {q.product}
                      </span>
                      <span className="mx-2">•</span>
                      <span>{q.date}</span>
                      <button
                        onClick={() => handleReply(q.id)}
                        className="ml-auto text-blue-600 hover:text-blue-700"
                      >
                        Reply
                      </button>
                    </div>
                    {q.replies.length > 0 && (
                      <RepliesList replies={q.replies} />
                    )}
                    {activeReplyId === q.id.toString() && (
                      <ReplyForm
                        onSubmit={() => submitReply(q.id, "question")}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {review.customerName}
                        </h3>
                        <div className="flex items-center mt-1">
                          {renderStars(review.rating)}
                        </div>
                      </div>
                      <button className="flex items-center text-sm text-gray-500 hover:text-gray-700">
                        <span className="mr-1">👍</span>
                        {review.helpful}
                      </button>
                    </div>
                    <p className="mt-2 text-gray-600">{review.review}</p>
                    <div className="mt-4 flex items-center text-sm text-gray-500">
                      <span className="font-medium text-gray-900">
                        {review.product}
                      </span>
                      <span className="mx-2">•</span>
                      <span>{review.date}</span>
                      <button
                        onClick={() => handleReply(review.id)}
                        className="ml-auto text-blue-600 hover:text-blue-700"
                      >
                        Reply
                      </button>
                    </div>
                    {review.replies.length > 0 && (
                      <RepliesList replies={review.replies} />
                    )}
                    {activeReplyId === review.id.toString() && (
                      <ReplyForm
                        onSubmit={() => submitReply(review.id, "review")}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "complaints" && (
              <div className="space-y-4">
                {complaints.map((complaint) => (
                  <div
                    key={complaint.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {complaint.customerName}
                        </h3>
                        <p className="mt-1 text-gray-600">
                          {complaint.complaint}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(
                            complaint.priority as any
                          )}`}
                        >
                          {complaint.priority}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                            complaint.status as any
                          )}`}
                        >
                          {complaint.status}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-gray-500">
                      <span className="font-medium text-gray-900">
                        {complaint.product}
                      </span>
                      <span className="mx-2">•</span>
                      <span>{complaint.date}</span>
                      <button
                        onClick={() => handleReply(complaint.id)}
                        className="ml-auto text-blue-600 hover:text-blue-700"
                      >
                        Reply
                      </button>
                    </div>
                    {complaint.replies.length > 0 && (
                      <RepliesList replies={complaint.replies} />
                    )}
                    {activeReplyId === complaint.id.toString() && (
                      <ReplyForm
                        onSubmit={() => submitReply(complaint.id, "complaint")}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerQuery;
