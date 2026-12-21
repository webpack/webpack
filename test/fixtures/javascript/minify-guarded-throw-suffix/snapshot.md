## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[14,15] name[15,16] =[16,17] name[17,18] ;[18,19] if[19,21] ([21,22] name[22,23] )[23,24] throw[24,29] name[30,31] ;[31,32] if[32,34] ([34,35] name[35,36] )[36,37] name[37,38] =[38,39] name[39,40] ;[40,41] throw[41,46] name[47,48] }[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[14,49]
      body[0]: ExpressionStatement[15,19]
        expression: AssignmentExpression[15,18] operator="="
          left: Identifier[15,16] name="a"
          right: Identifier[17,18] name="b"
      body[1]: IfStatement[19,32]
        test: Identifier[22,23] name="a"
        consequent: ThrowStatement[24,32]
          argument: Identifier[30,31] name="a"
      body[2]: IfStatement[32,41]
        test: Identifier[35,36] name="b"
        consequent: ExpressionStatement[37,41]
          expression: AssignmentExpression[37,40] operator="="
            left: Identifier[37,38] name="c"
            right: Identifier[39,40] name="b"
      body[3]: ThrowStatement[41,48]
        argument: Identifier[47,48] name="c"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  a = b;
  if (a) throw a;
  if (b) c = b;
  throw c;
}
```

## prints {"mode":"minify"}: code

```
function foo(){a=b;if(a)throw a;if(b)c=b;throw c}
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
function foo(){throw a=b,a?a:(b?c=b:0,c)}
```

## prints {"mode":"copy"}: code

```
function foo(){a=b;if(a)throw a;if(b)c=b;throw c}

```
