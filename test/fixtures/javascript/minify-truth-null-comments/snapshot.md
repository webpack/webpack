## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] if[8,10] ([10,11] true[11,15] ?[15,16] comment[16,31|18,29|16,18]/* null[31,35] :[35,36] name[36,37] _=[37,39] num[39,40] )[40,41] name[41,48] .[48,49] name[49,52] ([52,53] string[53,58|54,57]="bad" )[58,59] ;[59,60] name[60,67] .[67,68] name[68,71] ([71,72] name[72,73] )[73,74] ;[74,75] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="b"
      init: Literal[6,7] value=2 raw="2"
  body[1]: IfStatement[8,60]
    test: ConditionalExpression[11,40]
      test: Literal[11,15] value=true raw="true"
      consequent: Literal[31,35] raw="null"
      alternate: AssignmentExpression[36,40] operator="+="
        left: Identifier[36,37] name="b"
        right: Literal[39,40] value=3 raw="3"
    consequent: ExpressionStatement[41,60]
      expression: CallExpression[41,59]
        callee: MemberExpression[41,52]
          object: Identifier[41,48] name="console"
          property: Identifier[49,52] name="log"
        arguments: Literal[53,58] value="bad" raw="\"bad\""
  body[2]: ExpressionStatement[60,75]
    expression: CallExpression[60,74]
      callee: MemberExpression[60,71]
        object: Identifier[60,67] name="console"
        property: Identifier[68,71] name="log"
      arguments: Identifier[72,73] name="b"
```

## prints {"mode":"beautify"}: code

```
var b = 2;
if (true ? null : b += 3) console.log("bad");
console.log(b);
```

## prints {"mode":"minify"}: code

```
var b=2;if(true?null:b+=3)console.log("bad");console.log(b);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var b=2;console.log(b);
```

## prints {"mode":"copy"}: code

```
var b=2;if(true?/*! null arm */null:b+=3)console.log("bad");console.log(b);

```
