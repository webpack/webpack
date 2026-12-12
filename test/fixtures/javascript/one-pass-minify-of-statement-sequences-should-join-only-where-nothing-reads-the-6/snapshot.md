## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] string[17,20|18,19]="a" +/-[20,21] string[21,24|22,23]="b" ;[24,25] return[25,31] name[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,34]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: ExpressionStatement[17,25]
        expression: BinaryExpression[17,24] operator="+"
          left: Literal[17,20] value="a" raw="\"a\""
          right: Literal[21,24] value="b" raw="\"b\""
      body[2]: ReturnStatement[25,33]
        argument: Identifier[32,33] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  "a" + "b";
  return h;
}
```

## prints {"mode":"minify"}: code

```
function f(){g();"a"+"b";return h}
```

## prints {"mode":"minify","compress":{"toplevel":false,"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){g();"ab";return h}
```

## prints {"mode":"copy"}: code

```
function f(){g();"a"+"b";return h}
```
