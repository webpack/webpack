## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] name[17,18] ([18,19] )[19,20] ;[20,21] if[21,23] ([23,24] name[24,25] )[25,26] return[26,32] num[33,34] ;[34,35] return[35,41] num[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,44]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="a"
      body[1]: ExpressionStatement[17,21]
        expression: CallExpression[17,20]
          callee: Identifier[17,18] name="b"
      body[2]: IfStatement[21,35]
        test: Identifier[24,25] name="c"
        consequent: ReturnStatement[26,35]
          argument: Literal[33,34] value=1 raw="1"
      body[3]: ReturnStatement[35,43]
        argument: Literal[42,43] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f() {
  a();
  b();
  if (c) return 1;
  return 2;
}
```

## prints {"mode":"minify"}: code

```
function f(){a();b();if(c)return 1;return 2}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return a(),b(),c?1:2}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(){return a(),b(),c?1:2}
```

## prints {"mode":"copy"}: code

```
function f(){a();b();if(c)return 1;return 2}
```
