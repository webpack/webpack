## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,14] )[14,15] {[15,16] return[16,22] name[23,26] }[26,27] name[27,28] ([28,29] num[29,30] )[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    params: Identifier[11,14] name="aaa"
    body: BlockStatement[15,27]
      body: ReturnStatement[16,26]
        argument: Identifier[23,26] name="aaa"
  body[1]: ExpressionStatement[27,31]
    expression: CallExpression[27,31]
      callee: Identifier[27,28] name="f"
      arguments: Literal[29,30] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(aaa) {
  return aaa;
}
f(1);
```

## prints {"mode":"minify"}: code

```
function f(aaa){return aaa}f(1);
```

## prints {"mode":"minify","compress":{},"mangle":{"reserved":{}}}: code

```
function f(a){return a}f(1);
```

## prints {"mode":"minify","compress":{},"mangle":{"reserved":"a"}}: code

```
function f(a){return a}f(1);
```

## prints {"mode":"copy"}: code

```
function f(aaa){return aaa}f(1)
```

## prints {"mode":"minify","compress":{},"mangle":{"reserved":{"fixture":"reservedSet"}}}: code

```
function f(f){return f}f(1);
```
