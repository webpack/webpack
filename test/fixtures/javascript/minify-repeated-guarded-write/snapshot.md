## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[14,16] ([17,18] name[18,19] )[19,20] name[21,22] =[23,24] num[25,26] ;[26,27] if[28,30] ([31,32] name[32,33] )[33,34] name[35,36] =[37,38] num[39,40] ;[40,41] }[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,43]
      body[0]: IfStatement[14,27]
        test: Identifier[18,19] name="x"
        consequent: ExpressionStatement[21,27]
          expression: AssignmentExpression[21,26] operator="="
            left: Identifier[21,22] name="y"
            right: Literal[25,26] value=0 raw="0"
      body[1]: IfStatement[28,41]
        test: Identifier[32,33] name="y"
        consequent: ExpressionStatement[35,41]
          expression: AssignmentExpression[35,40] operator="="
            left: Identifier[35,36] name="y"
            right: Literal[39,40] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) y = 0;
  if (y) y = 0;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x)y=0;if(y)y=0}
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"sourceType":"script"}: code

```
function f(){x&&(y=0),y&&(y=0)}
```

## prints {"mode":"copy"}: code

```
function f(){ if (x) y = 0; if (y) y = 0; }

```
