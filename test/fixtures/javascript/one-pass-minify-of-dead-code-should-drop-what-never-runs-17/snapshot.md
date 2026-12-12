## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] ([20,21] )[21,22] )[22,23] {[24,25] return[26,32] name[33,34] }[35,36] return[37,43] name[44,45] ;[45,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,48]
      body[0]: IfStatement[15,36]
        test: CallExpression[19,22]
          callee: Identifier[19,20] name="x"
        consequent: BlockStatement[24,36]
          body: ReturnStatement[26,34]
            argument: Identifier[33,34] name="a"
      body[1]: ReturnStatement[37,46]
        argument: Identifier[44,45] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x()) {
    return a;
  }
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x()){return a}return a}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return x(),a}
```

## prints {"mode":"copy"}: code

```
function f() { if (x()) { return a } return a; }

```
