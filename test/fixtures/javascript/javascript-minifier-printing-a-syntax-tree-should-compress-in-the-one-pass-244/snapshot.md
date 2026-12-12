## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] !/~[17,18] name[18,19] )[19,20] {[20,21] return[21,27] name[28,29] ,[29,30] name[30,31] }[31,32] return[32,38] name[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[13,41]
      body[0]: IfStatement[14,32]
        test: UnaryExpression[17,19] prefix operator="!"
          argument: Identifier[18,19] name="n"
        consequent: BlockStatement[20,32]
          body: ReturnStatement[21,31]
            argument: SequenceExpression[28,31]
              expressions[0]: Identifier[28,29] name="a"
              expressions[1]: Identifier[30,31] name="b"
      body[1]: ReturnStatement[32,40]
        argument: Identifier[39,40] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(n) {
  if (!n) {
    return a, b;
  }
  return c;
}
```

## prints {"mode":"minify"}: code

```
function f(n){if(!n){return a,b}return c}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return n?c:(a,b)}
```

## prints {"mode":"copy"}: code

```
function f(n){if(!n){return a,b}return c}
```
