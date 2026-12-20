## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] function[16,24] name[25,26] ([26,27] )[27,28] {[29,30] }[30,31] name[32,37] regexp[38,42|39,41]=/re/ ;[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,45]
      body[0]: FunctionDeclaration[16,31]
        id: Identifier[25,26] name="f"
        body: BlockStatement[29,31]
      body[1]: ExpressionStatement[32,43]
        expression: YieldExpression[32,42]
          argument: Literal[38,42] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  function f() {}
  yield /re/;
}
```

## prints {"mode":"minify"}: code

```
function*g(){function f(){}yield/re/}
```

## prints {"mode":"copy"}: code

```
function* g() { function f() {} yield /re/; }
```
