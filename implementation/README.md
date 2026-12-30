# OCaml Backtracking and Continuation-Passing Style Tutorial - Implementation

This directory contains the OCaml implementation of the `find` and `find_cps` functions shown in the tutorial.

## Prerequisites

Before building or running the project, ensure you have the following:

- [OCaml](https://ocaml.org/) (the project was implemented and tested using version 4.14)
- [opam](https://opam.ocaml.org/)
- [dune](https://dune.build/)

## Building

1. Clone the repository:

```sh
git clone https://github.com/MartyO256/ocaml-backtracking-and-continuation-passing-style-tutorial.git
cd ocaml-backtracking-and-continuation-passing-style-tutorial/implementation
```

2. Creating an opam switch:

```sh
opam switch create .
eval $(opam env)
```

3. Installing dependencies:

```sh
opam install . --deps-only --with-test
```

4. Build the project using dune:

```sh
dune build
```

## Testing

Run the tests using dune:

```sh
dune runtest
```
