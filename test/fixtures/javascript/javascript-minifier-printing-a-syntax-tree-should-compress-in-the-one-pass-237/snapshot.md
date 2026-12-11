## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] for[14,17] ([17,18] name[18,19] name[20,22] name[23,24] )[24,25] {[25,26] }[26,27] while[27,32] ([32,33] name[33,34] ([34,35] )[35,36] )[36,37] {[37,38] }[38,39] name[39,40] :[40,41] {[41,42] }[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,44]
      body[0]: ForOfStatement[14,27]
        left: Identifier[18,19] name="a"
        right: Identifier[23,24] name="b"
        body: BlockStatement[25,27]
      body[1]: WhileStatement[27,39]
        test: CallExpression[33,36]
          callee: Identifier[33,34] name="a"
        body: BlockStatement[37,39]
      body[2]: LabeledStatement[39,43]
        label: Identifier[39,40] name="l"
        body: BlockStatement[41,43]
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  for (a of b) {}
  while (a()) {}
  l: {}
}
```

## prints {"mode":"minify"}: code

```
function f(a){for(a of b){}while(a()){}l:{}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){for(f of b);for(;f(););}
```

## prints {"mode":"copy"}: code

```
function f(a){for(a of b){}while(a()){}l:{}}
```
