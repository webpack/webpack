## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] in[7,9] name[10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] =[21,22] num[23,24] )[24,25] {[26,27] name[28,29] =[30,31] num[32,33] ;[33,34] continue[35,43] ;[43,44] }[45,46] name[47,48] =[49,50] num[51,52] ,[52,53] name[54,55] ([55,56] )[56,57] ;[57,58] }[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ForInStatement[0,60]
    left: Identifier[5,6] name="x"
    right: Identifier[10,11] name="y"
    body: BlockStatement[13,60]
      body[0]: IfStatement[15,46]
        test: AssignmentExpression[19,24] operator="="
          left: Identifier[19,20] name="a"
          right: Literal[23,24] value=1 raw="1"
        consequent: BlockStatement[26,46]
          body[0]: ExpressionStatement[28,34]
            expression: AssignmentExpression[28,33] operator="="
              left: Identifier[28,29] name="b"
              right: Literal[32,33] value=2 raw="2"
          body[1]: ContinueStatement[35,44]
      body[1]: ExpressionStatement[47,58]
        expression: SequenceExpression[47,57]
          expressions[0]: AssignmentExpression[47,52] operator="="
            left: Identifier[47,48] name="c"
            right: Literal[51,52] value=3 raw="3"
          expressions[1]: CallExpression[54,57]
            callee: Identifier[54,55] name="d"
```

## prints {"mode":"beautify"}: code

```
for (x in y) {
  if (a = 1) {
    b = 2;
    continue;
  }
  c = 3, d();
}
```

## prints {"mode":"minify"}: code

```
for(x in y){if(a=1){b=2;continue}c=3,d()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(x in y)(a=1)?b=2:(c=3,d());
```

## prints {"mode":"copy"}: code

```
for (x in y) { if (a = 1) { b = 2; continue; } c = 3, d(); }

```
