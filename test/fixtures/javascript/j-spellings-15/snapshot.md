## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] ([20,21] name[21,22] =[23,24] name[25,26] ([26,27] )[27,28] ,[28,29] name[30,31] )[31,32] +/-[33,34] num[35,36] ;[36,37] ([39,40] name[40,41] =[42,43] name[44,45] ([45,46] )[46,47] ,[47,48] name[49,50] )[50,51] ?[52,53] name[54,61] .[61,62] name[62,65] ([65,66] name[66,67] )[67,68] :[69,70] name[71,72] ([72,73] )[73,74] ;[74,75] }[76,77] name[78,79] ([79,80] num[80,81] ,[81,82] ([83,84] )[84,85] =>[86,88] num[89,90] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="n"
    params[1]: Identifier[14,15] name="u"
    body: BlockStatement[17,77]
      body[0]: ExpressionStatement[20,37]
        expression: BinaryExpression[20,36] operator="+"
          left: SequenceExpression[21,31]
            expressions[0]: AssignmentExpression[21,28] operator="="
              left: Identifier[21,22] name="n"
              right: CallExpression[25,28]
                callee: Identifier[25,26] name="u"
            expressions[1]: Identifier[30,31] name="n"
          right: Literal[35,36] value=1 raw="1"
      body[1]: ExpressionStatement[39,75]
        expression: ConditionalExpression[39,74]
          test: SequenceExpression[40,50]
            expressions[0]: AssignmentExpression[40,47] operator="="
              left: Identifier[40,41] name="n"
              right: CallExpression[44,47]
                callee: Identifier[44,45] name="u"
            expressions[1]: Identifier[49,50] name="n"
          consequent: CallExpression[54,68]
            callee: MemberExpression[54,65]
              object: Identifier[54,61] name="console"
              property: Identifier[62,65] name="log"
            arguments: Identifier[66,67] name="n"
          alternate: CallExpression[71,74]
            callee: Identifier[71,72] name="u"
  body[1]: ExpressionStatement[78,92]
    expression: CallExpression[78,91]
      callee: Identifier[78,79] name="f"
      arguments[0]: Literal[80,81] value=0 raw="0"
      arguments[1]: ArrowFunctionExpression[83,90] expression
        body: Literal[89,90] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(n, u) {
  (n = u(), n) + 1;
  (n = u(), n) ? console.log(n) : u();
}
f(0, () => 1);
```

## prints {"mode":"minify"}: code

```
function f(n,u){(n=u(),n)+1;(n=u(),n)?console.log(n):u()}f(0,()=>1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(n,u){(n=u())+1,(n=u())?console.log(n):u()}f(0,()=>1);
```

## prints {"mode":"copy"}: code

```
function f(n, u) {
	(n = u(), n) + 1;
	(n = u(), n) ? console.log(n) : u();
}
f(0, () => 1);

```
