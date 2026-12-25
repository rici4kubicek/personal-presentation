---
title: HardPy without a database
description: 'New storage for an open-source device testing tool: data in JSON files instead of a database.'
date: 2025-12-29
problem: HardPy, an open-source tool for testing devices, needed a CouchDB database to run. For development, demos and smaller deployments, that was an unnecessary obstacle.
solution: A common storage interface, with a new option that saves data to JSON files. The operator panel detects by itself which storage is in use.
result: HardPy can run without an external database, and existing installations work unchanged. The change has been part of the project since December 2025.
link:
  label: View the pull request
  href: https://github.com/everypinio/hardpy/pull/239
  icon: github
---

## Problem

HardPy is a Python library for building test benches for devices. It stored test progress and results in a CouchDB database, and the panel that operators see read them from there.

Anyone who only wanted to try HardPy, or run it on a single computer, had to set up a database server first.

## Solution

The data handling was tied directly to CouchDB. The first step was therefore to separate **what** is stored from **where** it is stored. Each kind of data (the test run, its state and temporary reports) got its own interface and two implementations: the original one for CouchDB and a new one for JSON files.

The storage is chosen in the configuration:

```toml
[database]
storage_type = "json"
storage_path = "result"
```

What mattered:

- **Backward compatibility.** CouchDB stayed the default, so nothing changed for existing users.
- **Safe writes.** A file is replaced in one step, so an interrupted write doesn't leave it half-written.
- **One panel for both options.** The operator panel finds out the storage type by itself and loads the data either from the database or through an API.

The change also includes a sample project and documentation.

## Result

HardPy can run without an external database. The results are also in readable files that are easy to archive and share.

The change was released in version 0.20.0. I later built on it with a test history in the operator panel, which works with both kinds of storage.
