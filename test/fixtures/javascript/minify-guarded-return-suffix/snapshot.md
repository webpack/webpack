## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[14,15] name[15,16] =[16,17] name[17,18] ;[18,19] if[19,21] ([21,22] name[22,23] )[23,24] return[24,30] name[31,32] ;[32,33] if[33,35] ([35,36] name[36,37] )[37,38] name[38,39] =[39,40] name[40,41] ;[41,42] return[42,48] name[49,50] }[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,51]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[14,51]
      body[0]: ExpressionStatement[15,19]
        expression: AssignmentExpression[15,18] operator="="
          left: Identifier[15,16] name="a"
          right: Identifier[17,18] name="b"
      body[1]: IfStatement[19,33]
        test: Identifier[22,23] name="a"
        consequent: ReturnStatement[24,33]
          argument: Identifier[31,32] name="a"
      body[2]: IfStatement[33,42]
        test: Identifier[36,37] name="b"
        consequent: ExpressionStatement[38,42]
          expression: AssignmentExpression[38,41] operator="="
            left: Identifier[38,39] name="c"
            right: Identifier[40,41] name="b"
      body[3]: ReturnStatement[42,50]
        argument: Identifier[49,50] name="c"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  a = b;
  if (a) return a;
  if (b) c = b;
  return c;
}
```

## prints {"mode":"minify"}: code

```
function foo(){a=b;if(a)return a;if(b)c=b;return c}
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
function foo(){return a=b,a?a:(b?c=b:0,c)}
```

## prints {"mode":"copy"}: code

```
function foo(){a=b;if(a)return a;if(b)c=b;return c}

```
