## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] }[14,15] name[16,17] ([17,18] name[18,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: FunctionDeclaration[0,15]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,15]
  body[1]: ExpressionStatement[16,26]
    expression: CallExpression[16,25]
      callee: Identifier[16,17] name="f"
      arguments: Identifier[18,24] name="marker"
```

## prints {"mode":"beautify"}: code

```
function f(a) {}
f(marker);
```

## prints {"mode":"minify"}: code

```
function f(a){}f(marker);
```

## prints {"mode":"copy"}: code

```
function f(a){} f(marker);
```
