## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] {[22,23] throw[24,29] name[30,31] }[32,33] throw[34,39] name[40,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,44]
      body[0]: IfStatement[15,33]
        test: Identifier[19,20] name="x"
        consequent: BlockStatement[22,33]
          body: ThrowStatement[24,31]
            argument: Identifier[30,31] name="a"
      body[1]: ThrowStatement[34,42]
        argument: Identifier[40,41] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) {
    throw a;
  }
  throw a;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x){throw a}throw a}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){throw x,a}
```

## prints {"mode":"copy"}: code

```
function f() { if (x) { throw a } throw a; }

```
