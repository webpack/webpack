## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] ?[24,25] +/-[25,26] name[26,27] :[27,28] +/-[28,29] name[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="n"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,31]
      body: ReturnStatement[16,30]
        argument: ConditionalExpression[23,30]
          test: Identifier[23,24] name="n"
          consequent: UnaryExpression[25,27] prefix operator="-"
            argument: Identifier[26,27] name="o"
          alternate: UnaryExpression[28,30] prefix operator="-"
            argument: Identifier[29,30] name="o"
```

## prints {"mode":"beautify"}: code

```
function f(n, o) {
  return n ? -o : -o;
}
```

## prints {"mode":"minify"}: code

```
function f(n,o){return n?-o:-o}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,o){return-o}
```

## prints {"mode":"copy"}: code

```
function f(n,o){return n?-o:-o}
```
