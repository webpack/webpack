## tokenizes: tokens

```
if[0,2] ([3,4] `[4,5] template[5,5] ${[5,7] name[7,8] }[8,9] template[9,9] `[9,10] ==/!=/===/!==[11,14] string[15,18|16,17]="a" )[18,19] name[20,22] ([22,23] )[23,24] ;[24,25] if[26,28] ([29,30] num[30,31] </>/<=/>=[32,33] num[34,35] ||[36,38] name[39,40] )[40,41] name[42,44] ([44,45] )[45,46] ;[46,47] if[48,50] ([51,52] ([52,53] name[53,54] ,[54,55] num[56,57] )[57,58] )[58,59] name[60,62] ([62,63] )[63,64] ;[64,65] if[66,68] ([69,70] regexp[70,73|71,72]=/x/ )[73,74] name[75,77] ([77,78] )[78,79] ;[79,80] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: IfStatement[0,25]
    test: BinaryExpression[4,18] operator="==="
      left: TemplateLiteral[4,10]
        quasis[0]: TemplateElement[5,5] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[9,9] value={"raw":"","cooked":""} tail
        expressions: Identifier[7,8] name="a"
      right: Literal[15,18] value="a" raw="'a'"
    consequent: ExpressionStatement[20,25]
      expression: CallExpression[20,24]
        callee: Identifier[20,22] name="fn"
  body[1]: IfStatement[26,47]
    test: LogicalExpression[30,40] operator="||"
      left: BinaryExpression[30,35] operator=">"
        left: Literal[30,31] value=1 raw="1"
        right: Literal[34,35] value=2 raw="2"
      right: Identifier[39,40] name="a"
    consequent: ExpressionStatement[42,47]
      expression: CallExpression[42,46]
        callee: Identifier[42,44] name="fn"
  body[2]: IfStatement[48,65]
    test: SequenceExpression[53,57]
      expressions[0]: Identifier[53,54] name="a"
      expressions[1]: Literal[56,57] value=1 raw="1"
    consequent: ExpressionStatement[60,65]
      expression: CallExpression[60,64]
        callee: Identifier[60,62] name="fn"
  body[3]: IfStatement[66,80]
    test: Literal[70,73] raw="/x/"
    consequent: ExpressionStatement[75,80]
      expression: CallExpression[75,79]
        callee: Identifier[75,77] name="fn"
```

## prints {"mode":"beautify"}: code

```
if (`${a}` === "a") fn();
if (1 > 2 || a) fn();
if (a, 1) fn();
if (/x/) fn();
```

## prints {"mode":"minify"}: code

```
if(`${a}`==="a")fn();if(1>2||a)fn();if(a,1)fn();if(/x/)fn();
```

## prints {"mode":"copy"}: code

```
if (`${a}` === 'a') fn(); if (1 > 2 || a) fn(); if ((a, 1)) fn(); if (/x/) fn();
```
