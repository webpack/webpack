## tokenizes: tokens

```
switch[0,6] ([7,8] ([8,9] this[9,13] comment[14,24|16,22|14,16]/* .[24,25] name[25,30] =[31,32] num[33,34] ,[34,35] string[36,41|37,40]="abc" .[41,42] name[42,47] ([47,48] string[48,51|49,50]="," )[51,52] )[52,53] )[53,54] {[55,56] case[58,62] string[63,66|64,65]="x" :[66,67] name[70,77] .[77,78] name[78,81] ([81,82] num[82,83] )[83,84] ;[84,85] }[86,87] name[88,95] .[95,96] name[96,99] ([99,100] this[100,104] .[104,105] name[105,110] )[110,111] ;[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: SwitchStatement[0,87]
    discriminant: SequenceExpression[9,52]
      expressions[0]: AssignmentExpression[9,34] operator="="
        left: MemberExpression[9,30]
          object: ThisExpression[9,13]
          property: Identifier[25,30] name="count"
        right: Literal[33,34] value=1 raw="1"
      expressions[1]: CallExpression[36,52]
        callee: MemberExpression[36,47]
          object: Literal[36,41] value="abc" raw="\"abc\""
          property: Identifier[42,47] name="split"
        arguments: Literal[48,51] value="," raw="\",\""
    cases: SwitchCase[58,85]
      test: Literal[63,66] value="x" raw="\"x\""
      consequent: ExpressionStatement[70,85]
        expression: CallExpression[70,84]
          callee: MemberExpression[70,81]
            object: Identifier[70,77] name="console"
            property: Identifier[78,81] name="log"
          arguments: Literal[82,83] value=1 raw="1"
  body[1]: ExpressionStatement[88,112]
    expression: CallExpression[88,111]
      callee: MemberExpression[88,99]
        object: Identifier[88,95] name="console"
        property: Identifier[96,99] name="log"
      arguments: MemberExpression[100,110]
        object: ThisExpression[100,104]
        property: Identifier[105,110] name="count"
```

## prints {"mode":"beautify"}: code

```
switch (this.count = 1, "abc".split(",")) {
  case "x":
    console.log(1);
}
console.log(this.count);
```

## prints {"mode":"minify"}: code

```
switch(this.count=1,"abc".split(",")){case"x":console.log(1)}console.log(this.count);
```

## prints {"mode":"minify","compress":{"computed_props":false,"if_return":false,"switches":false,"passes":1},"format":{"comments":"all"}}: code

```
if((this/* kept */.count=1,"abc".split(","))==="x")console.log(1);console.log(this.count);
```

## prints {"mode":"copy"}: code

```
switch ((this /* kept */.count = 1, "abc".split(","))) {
	case "x":
		console.log(1);
}
console.log(this.count);

```
