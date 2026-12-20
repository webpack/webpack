## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[16,18] ([19,20] name[20,21] )[21,22] name[23,24] =[25,26] num[27,28] ;[28,29] else[31,35] name[36,37] =[38,39] num[40,41] ;[41,42] if[44,46] ([47,48] name[48,49] )[49,50] name[51,52] _=[53,55] num[56,57] ;[57,58] else[60,64] name[65,66] _=[67,69] num[70,71] ;[71,72] if[74,76] ([77,78] name[78,79] )[79,80] name[81,82] =[83,84] num[85,86] ;[86,87] else[89,93] name[94,95] =[96,97] num[98,99] ;[99,100] }[101,102] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body: FunctionDeclaration[0,102]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,102]
      body[0]: IfStatement[16,42]
        test: Identifier[20,21] name="x"
        consequent: ExpressionStatement[23,29]
          expression: AssignmentExpression[23,28] operator="="
            left: Identifier[23,24] name="y"
            right: Literal[27,28] value=3 raw="3"
        alternate: ExpressionStatement[36,42]
          expression: AssignmentExpression[36,41] operator="="
            left: Identifier[36,37] name="y"
            right: Literal[40,41] value=4 raw="4"
      body[1]: IfStatement[44,72]
        test: Identifier[48,49] name="x"
        consequent: ExpressionStatement[51,58]
          expression: AssignmentExpression[51,57] operator="+="
            left: Identifier[51,52] name="y"
            right: Literal[56,57] value=3 raw="3"
        alternate: ExpressionStatement[65,72]
          expression: AssignmentExpression[65,71] operator="+="
            left: Identifier[65,66] name="y"
            right: Literal[70,71] value=4 raw="4"
      body[2]: IfStatement[74,100]
        test: Identifier[78,79] name="x"
        consequent: ExpressionStatement[81,87]
          expression: AssignmentExpression[81,86] operator="="
            left: Identifier[81,82] name="y"
            right: Literal[85,86] value=3 raw="3"
        alternate: ExpressionStatement[94,100]
          expression: AssignmentExpression[94,99] operator="="
            left: Identifier[94,95] name="z"
            right: Literal[98,99] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) y = 3; else y = 4;
  if (x) y += 3; else y += 4;
  if (x) y = 3; else z = 4;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x)y=3;else y=4;if(x)y+=3;else y+=4;if(x)y=3;else z=4}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(){y=x?3:4,x?y+=3:y+=4,x?y=3:z=4}
```

## prints {"mode":"copy"}: code

```
function f() {
	if (x) y = 3;
	else y = 4;
	if (x) y += 3;
	else y += 4;
	if (x) y = 3;
	else z = 4;
}

```
