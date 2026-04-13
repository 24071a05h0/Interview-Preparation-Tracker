import React, { useState, useEffect } from 'react';
import api from '../services/api';

const ROADMAP_TOPICS = [
  {
    category: 'Data Structures & Algorithms',
    topics: [
      { id: 'DSA-Arrays', title: 'Arrays', description: 'Prefix Sum, Two Pointers, Sliding Window, Dutch National Flag' },
      { id: 'DSA-Strings', title: 'Strings', description: 'Anagrams, Palindromes, KMP Algorithm, Rabin-Karp' },
      { id: 'DSA-LinkedLists', title: 'Linked Lists', description: 'Reversal, Cycle Detection, Fast & Slow Pointers, LRU Cache' },
      { id: 'DSA-Stacks', title: 'Stacks & Queues', description: 'Next Greater Element, Monotonic Stack, Sliding Window Maximum' },
      { id: 'DSA-Trees', title: 'Trees', description: 'Binary Trees, BST, DFS, BFS, Lowest Common Ancestor, Segment Trees' },
      { id: 'DSA-Heaps', title: 'Heaps / Priority Queue', description: 'Top K Elements, Merge K Sorted Lists, Median of Data Stream' },
      { id: 'DSA-Graphs', title: 'Graphs', description: 'Matrix, Adjacency List, Dijkstra, Bellman-Ford, Floyd Warshall, Topological Sort, MST' },
      { id: 'DSA-DP', title: 'Dynamic Programming', description: 'Knapsack, LCS, LIS, Matrix Chain Multiplication, DP on Trees, DP on Grids' },
      { id: 'DSA-Tries', title: 'Tries', description: 'Word Dictionary, Auto-complete, Maximum XOR' },
      { id: 'DSA-Math', title: 'Math & Geometry', description: 'Prime Factorization, Sieve of Eratosthenes, Modulo Arithmetic, Convex Hull' }
    ]
  },
  {
    category: 'Database Management Systems',
    topics: [
      { id: 'DBMS-Intro', title: 'Databases Intro', description: 'File System vs DBMS, Schemas, Instances, 3-Schema Architecture' },
      { id: 'DBMS-SQL', title: 'SQL & Queries', description: 'DDL, DML, DQL, Joins, Group By, Having, Nested Subqueries, Correlated Subqueries' },
      { id: 'DBMS-Norm', title: 'Normalization', description: '1NF, 2NF, 3NF, BCNF, Functional Dependencies, Closure' },
      { id: 'DBMS-Trans', title: 'Transactions', description: 'ACID Properties, States of a Transaction, Serializability' },
      { id: 'DBMS-Concurrency', title: 'Concurrency Control', description: 'Lock-based Protocols, 2PL, Timestamp Ordering, Deadlock Handling' },
      { id: 'DBMS-Index', title: 'Indexing & Hashing', description: 'B-Trees, B+ Trees, Clustered vs Non-Clustered Indexes, Static/Dynamic Hashing' },
      { id: 'DBMS-NoSQL', title: 'Relational vs NoSQL', description: 'CAP Theorem, Document DBs (MongoDB), Key-Value Stores (Redis)' }
    ]
  },
  {
    category: 'Operating Systems',
    topics: [
      { id: 'OS-Intro', title: 'OS Basics', description: 'Types of OS, Monolithic vs Microkernel, System Calls, Interrupts' },
      { id: 'OS-Process', title: 'Process Management', description: 'PCB, Process States, Context Switching, Inter-Process Communication (IPC)' },
      { id: 'OS-Sched', title: 'CPU Scheduling', description: 'FCFS, SJF, Round Robin, Priority Scheduling, Multilevel Queue' },
      { id: 'OS-Thread', title: 'Threads & Concurrency', description: 'User vs Kernel Threads, Multithreading Models, Mutex, Semaphores, Monitors' },
      { id: 'OS-Sync', title: 'Process Synchronization', description: 'Critical Section, Producer-Consumer, Readers-Writers, Dining Philosophers' },
      { id: 'OS-Deadlock', title: 'Deadlocks', description: 'Necessary Conditions, Banker\'s Algorithm, Prevention, Avoidance, Detection & Recovery' },
      { id: 'OS-Memory', title: 'Memory Management', description: 'Paging, Segmentation, TLB, Virtual Memory, Page Faults, Thrashing' },
      { id: 'OS-PageRepl', title: 'Page Replacement Algorithms', description: 'FIFO, LRU, Optimal, Belady\'s Anomaly' }
    ]
  },
  {
    category: 'Computer Networks',
    topics: [
      { id: 'CN-Intro', title: 'Networking Basics', description: 'LAN, WAN, MAN, Topologies (Star, Ring, Mesh), Transmission Media' },
      { id: 'CN-OSI', title: 'OSI & TCP/IP Models', description: 'Function of each layer, Encapsulation vs Decapsulation' },
      { id: 'CN-DataLink', title: 'Data Link Layer', description: 'Framing, Error Detection (CRC, Checksum), MAC Addresses, CSMA/CD, Switches' },
      { id: 'CN-Network', title: 'Network Layer', description: 'IPv4 vs IPv6, Subnetting, CIDR, Fragmentation, Routing Protocols (OSPF, BGP), ICMP' },
      { id: 'CN-Transport', title: 'Transport Layer', description: 'TCP vs UDP, Three-way Handshake, Flow Control, Congestion Control, Multiplexing' },
      { id: 'CN-App', title: 'Application Layer', description: 'HTTP/HTTPS, DNS (Iterative vs Recursive), FTP, SMTP, DHCP, POP3/IMAP' },
      { id: 'CN-Security', title: 'Network Security', description: 'Cryptography, Symmetric vs Asymmetric Keys, SSL/TLS, IPSec, Firewalls' }
    ]
  },
  {
    category: 'System Design',
    topics: [
      { id: 'SD-Basics', title: 'Design Basics', description: 'Scalability (Vertical vs Horizontal), Latency vs Throughput, CAP Theorem, PACELC' },
      { id: 'SD-LB', title: 'Load Balancing', description: 'Algorithms (Round Robin, Least Connections, IP Hash), Consistent Hashing, API Gateways' },
      { id: 'SD-Cache', title: 'Caching Strategies', description: 'Write-through, Write-around, Write-back, Eviction Policies, Redis, Memcached, CDN' },
      { id: 'SD-DB', title: 'Databases & Sharding', description: 'SQL vs NoSQL, Master-Slave Replication, Master-Master, Sharding Strategies' },
      { id: 'SD-Micro', title: 'Architecture Patterns', description: 'Microservices vs Monoliths, Event-Driven Architecture, CQRS, SAGA Pattern' },
      { id: 'SD-MsgQ', title: 'Message Queues', description: 'Kafka vs RabbitMQ, Pub/Sub Model, Asynchronous Processing, Dead Letter Queues' },
      { id: 'SD-Security', title: 'System Security', description: 'OAuth 2.0, JWT, Rate Limiting, Threat Modeling, DDoS Mitigation' }
    ]
  }
];

const Roadmap = () => {

  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const fetchRoadmap = async () => {
    try {
      const { data } = await api.get('/roadmap/get');

      const progressMap = {};
      data.forEach(item => {
        progressMap[item.topic] = item.completed;
      });

      setProgress(progressMap);

    } catch (error) {
      console.error('Error fetching roadmap:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTopic = async (topicId) => {

    const isCompleted = !progress[topicId];

    setProgress(prev => ({
      ...prev,
      [topicId]: isCompleted
    }));

    try {

      await api.put('/roadmap/update', {
        topic: topicId,
        completed: isCompleted
      });

    } catch (error) {

      console.error('Error updating roadmap:', error);

      setProgress(prev => ({
        ...prev,
        [topicId]: !isCompleted
      }));

    }
  };

  const totalTopicsCount = ROADMAP_TOPICS.reduce(
    (acc, cat) => acc + cat.topics.length,
    0
  );

  const completedCount = ROADMAP_TOPICS.reduce(
    (acc, cat) => acc + cat.topics.filter((t) => progress[t.id]).length,
    0
  );

  const progressPercentage =
    totalTopicsCount === 0
      ? 0
      : Math.round((completedCount / totalTopicsCount) * 100);

  if (loading) {
    return <div className="text-center mt-5">Loading roadmap...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">

      <div className="mb-5">
        <h2 className="fw-bold m-0">Interview Preparation Roadmap</h2>
        <p className="text-muted m-0 mt-2">
          Core topics to master before your interviews.
        </p>
      </div>

      {/* Overall Progress */}
      <div className="mb-5">
        <div className="progress" style={{ height: "8px" }}>
          <div
            className="progress-bar bg-success"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <p className="text-muted mt-2">
          {completedCount} / {totalTopicsCount} topics completed
        </p>
      </div>

      {ROADMAP_TOPICS.map((category) => {

        const catTopicsCompleted =
          category.topics.filter(t => progress[t.id]).length;

        const catPercentage =
          Math.round(
            (catTopicsCompleted / category.topics.length) * 100
          );

        return (

          <div key={category.category} className="mb-5 dashboard-card p-4">

            <div className="d-flex justify-content-between align-items-end border-bottom pb-2 mb-3" style={{ borderColor: 'var(--card-border)' }}>
              <h4 className="text-light m-0 fw-bold">
                {category.category}
              </h4>

              <span className="text-primary fw-bold fs-5">
                {catPercentage}%
              </span>
            </div>

            <div className="progress mb-4" style={{ height: '8px', backgroundColor: '#e2e8f0' }}> {/* Slate 200 */}
              <div
                className="progress-bar bg-primary"
                style={{ width: `${catPercentage}%`, transition: 'width 0.5s ease-in-out' }}
              />
            </div>

            <div className="row g-4">

              {category.topics.map((topic) => (

                <div className="col-md-6" key={topic.id}>

                  <div
                    className={`p-4 h-100 rounded-3 dashboard-card ${progress[topic.id]
                        ? 'border border-success bg-success bg-opacity-10'
                        : ''
                      }`}
                    style={{
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      border: progress[topic.id] ? undefined : '1px solid var(--card-border)',
                      backgroundColor: progress[topic.id] ? undefined : '#ffffff'
                    }}
                    onClick={() => toggleTopic(topic.id)}
                  >

                    <div className="d-flex justify-content-between align-items-start">

                      <div>
                        <h5
                          className={`fw-bold mb-2 ${progress[topic.id]
                              ? 'text-success'
                              : 'text-light'
                            }`}
                        >
                          {topic.title}
                        </h5>

                        <p className="text-muted small m-0">
                          {topic.description}
                        </p>
                      </div>

                      <div className="form-check form-switch ms-3">

                        <input
                          className="form-check-input fs-4"
                          type="checkbox"
                          role="switch"
                          checked={progress[topic.id] || false}
                          readOnly
                          style={{ cursor: 'pointer' }}
                        />

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        );

      })}

    </div>
  );
};

export default Roadmap;