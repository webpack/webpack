## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] ?.[17,19] name[19,22] ([22,23] name[23,24] )[24,25] )[25,26] return[26,32] ;[32,33] name[33,34] ([34,35] )[35,36] }[36,37] for[37,40] ([40,41] ;[41,42] ;[42,43] )[43,44] {[44,45] if[45,47] ([47,48] name[48,49] ?.[49,51] name[51,54] ([54,55] name[55,56] )[56,57] )[57,58] continue[58,66] ;[66,67] name[67,68] ([68,69] )[69,70] }[70,71] name[71,72] =[72,73] name[73,74] ?.[74,76] name[76,77] ?[77,78] !/~[78,79] num[79,80] :[80,81] name[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,37]
      body[0]: IfStatement[13,33]
        test: ChainExpression[16,25]
          expression: CallExpression[16,25]
            callee: MemberExpression[16,22] optional
              object: Identifier[16,17] name="t"
              property: Identifier[19,22] name="has"
            arguments: Identifier[23,24] name="x"
        consequent: ReturnStatement[26,33]
      body[1]: ExpressionStatement[33,36]
        expression: CallExpression[33,36]
          callee: Identifier[33,34] name="y"
  body[1]: ForStatement[37,71]
    body: BlockStatement[44,71]
      body[0]: IfStatement[45,67]
        test: ChainExpression[48,57]
          expression: CallExpression[48,57]
            callee: MemberExpression[48,54] optional
              object: Identifier[48,49] name="t"
              property: Identifier[51,54] name="has"
            arguments: Identifier[55,56] name="x"
        consequent: ContinueStatement[58,67]
      body[1]: ExpressionStatement[67,70]
        expression: CallExpression[67,70]
          callee: Identifier[67,68] name="y"
  body[2]: ExpressionStatement[71,82]
    expression: AssignmentExpression[71,82] operator="="
      left: Identifier[71,72] name="x"
      right: ConditionalExpression[73,82]
        test: ChainExpression[73,77]
          expression: MemberExpression[73,77] optional
            object: Identifier[73,74] name="t"
            property: Identifier[76,77] name="a"
        consequent: UnaryExpression[78,80] prefix operator="!"
          argument: Literal[79,80] value=1 raw="1"
        alternate: Identifier[81,82] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (t?.has(x)) return;
  y();
}
for (;;) {
  if (t?.has(x)) continue;
  y();
}
x = t?.a ? !1 : y;
```

## prints {"mode":"minify"}: code

```
function f(){if(t?.has(x))return;y()}for(;;){if(t?.has(x))continue;y()}x=t?.a?!1:y;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){t?.has(x)||y()}for(;;)t?.has(x)||y();x=!t?.a&&y;
```

## prints {"mode":"copy"}: code

```
function f(){if(t?.has(x))return;y()}for(;;){if(t?.has(x))continue;y()}x=t?.a?!1:y
```
