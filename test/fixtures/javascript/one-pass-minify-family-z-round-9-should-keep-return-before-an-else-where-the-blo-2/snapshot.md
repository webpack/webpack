## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] return[18,24] ;[24,25] else[25,29] name[30,31] ([31,32] )[32,33] ;[33,34] name[34,35] ([35,36] )[36,37] ;[37,38] if[38,40] ([40,41] name[41,42] )[42,43] name[43,44] ([44,45] )[45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,47]
      body[0]: IfStatement[13,34]
        test: Identifier[16,17] name="x"
        consequent: ReturnStatement[18,25]
        alternate: ExpressionStatement[30,34]
          expression: CallExpression[30,33]
            callee: Identifier[30,31] name="z"
      body[1]: ExpressionStatement[34,38]
        expression: CallExpression[34,37]
          callee: Identifier[34,35] name="w"
      body[2]: IfStatement[38,46]
        test: Identifier[41,42] name="q"
        consequent: ExpressionStatement[43,46]
          expression: CallExpression[43,46]
            callee: Identifier[43,44] name="v"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) return; else z();
  w();
  if (q) v();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x)return;else z();w();if(q)v()}
```

## prints {"mode":"copy"}: code

```
function f(){if(x)return;else z();w();if(q)v()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){if(!x)z(),w(),q&&v()}
```
