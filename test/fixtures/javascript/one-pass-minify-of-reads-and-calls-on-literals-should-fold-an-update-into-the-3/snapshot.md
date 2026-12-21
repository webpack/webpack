## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[16,17] name[17,21] ++/--[21,23] ;[23,24] return[24,30] name[31,35] }[35,36] name[36,37] ([37,38] name[38,39] )[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params: Identifier[11,15] name="café"
    body: BlockStatement[16,36]
      body[0]: ExpressionStatement[17,24]
        expression: UpdateExpression[17,23] operator="++"
          argument: Identifier[17,21] name="café"
      body[1]: ReturnStatement[24,35]
        argument: Identifier[31,35] name="café"
  body[1]: ExpressionStatement[36,40]
    expression: CallExpression[36,40]
      callee: Identifier[36,37] name="g"
      arguments: Identifier[38,39] name="f"
```

## prints {"mode":"beautify"}: code

```
function f(café) {
  café++;
  return café;
}
g(f);
```

## prints {"mode":"minify"}: code

```
function f(café){café++;return café}g(f);
```

## prints {"mode":"copy"}: code

```
function f(café){café++;return café}g(f)
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"ascii_only":true}}: code

```
function f(caf\u00e9){return++caf\u00e9}g(f);
```
