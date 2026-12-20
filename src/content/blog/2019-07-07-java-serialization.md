---
title: Java 序列化
description: Java 序列化的基本概念与常用 JSON 序列化工具整理（Jackson、Gson、Fastjson）。
date: 2019-07-07
author: 常智超
tags:
  - Java
  - 技术
---

### Java 序列化

Java 序列化是把 Java 对象转化成其他格式的字节流，这样可以让那个 Java 对象在 JVM 销毁之后依然保存，在下一次 JVM 重生的时候再次使用。

序列化字节流的存储格式可以根据用户的想法确定：

1. Java 原生的序列化工具将 Java 对象转化成二进制字节流，节省空间，读取高效，但是人类不能理解这些二进制的字节流。
2. 为了人类的理解方便，一些字节流通常设计为人类可以读懂的字符串，常见的有 XML、JSON，由于 JSON 简单易懂、格式清爽的特点，在 Web 应用开发中占据了越来越多的份额。

### 常用的 JSON 序列化工具

1. [Jackson](https://github.com/FasterXML/jackson)：是基于 Java 语言的开源 JSON 格式解析工具，整个库包含 3 个 jar 包：
   - `jackson-core.jar` —— 核心包（必须），提供基于“流模式”解析的 API。
   - `jackson-databind` —— 数据绑定包（可选），提供基于“对象绑定”和“树模型”相关 API。
   - `jackson-annotations` —— 注解包（可选），提供注解功能。
2. [GSON](https://github.com/google/gson)：Google 提供的用来在 Java 对象和 JSON 数据之间进行映射的 Java 类库。
3. [FastJSON](https://github.com/alibaba/fastjson)：阿里巴巴开源的 JSON 处理工具。
