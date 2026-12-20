## tokenizes: tokens

```
([0,1] {[1,2] name[2,5] :[5,6] name[6,10] .[10,11] name[11,14] }[14,15] =[15,16] {[16,17] name[17,20] :[20,21] name[21,22] }[22,23] )[23,24] ;[24,25] [[25,26] ...[26,29] name[29,33] .[33,34] name[34,39] ][39,40] =[40,41] [[41,42] ][42,43] ;[43,44] ([44,45] {[45,46] ...[46,49] name[49,53] .[53,54] name[54,58] }[58,59] =[59,60] name[60,61] )[61,62] ;[62,63] name[63,64] =[64,65] [[65,66] name[66,70] .[70,71] name[71,74] ([74,75] +/-[75,76] num[76,77] )[77,78] ,[78,79] name[79,83] .[83,84] name[84,89] ([89,90] num[90,93] )[93,94] ,[94,95] name[95,99] .[99,100] name[100,104] ([104,105] num[105,108] )[108,109] ,[109,110] name[110,114] .[114,115] name[115,120] ([120,121] num[121,124] )[124,125] ][125,126] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: AssignmentExpression[1,23] operator="="
      left: ObjectPattern[1,15]
        properties: Property[2,14] kind="init"
          key: Identifier[2,5] name="abs"
          value: MemberExpression[6,14]
            object: Identifier[6,10] name="Math"
            property: Identifier[11,14] name="abs"
      right: ObjectExpression[16,23]
        properties: Property[17,22] kind="init"
          key: Identifier[17,20] name="abs"
          value: Identifier[21,22] name="f"
  body[1]: ExpressionStatement[25,44]
    expression: AssignmentExpression[25,43] operator="="
      left: ArrayPattern[25,40]
        elements: RestElement[26,39]
          argument: MemberExpression[29,39]
            object: Identifier[29,33] name="Math"
            property: Identifier[34,39] name="round"
      right: ArrayExpression[41,43]
  body[2]: ExpressionStatement[44,63]
    expression: AssignmentExpression[45,61] operator="="
      left: ObjectPattern[45,59]
        properties: RestElement[46,58]
          argument: MemberExpression[49,58]
            object: Identifier[49,53] name="Math"
            property: Identifier[54,58] name="ceil"
      right: Identifier[60,61] name="o"
  body[3]: ExpressionStatement[63,126]
    expression: AssignmentExpression[63,126] operator="="
      left: Identifier[63,64] name="x"
      right: ArrayExpression[65,126]
        elements[0]: CallExpression[66,78]
          callee: MemberExpression[66,74]
            object: Identifier[66,70] name="Math"
            property: Identifier[71,74] name="abs"
          arguments: UnaryExpression[75,77] prefix operator="-"
            argument: Literal[76,77] value=1 raw="1"
        elements[1]: CallExpression[79,94]
          callee: MemberExpression[79,89]
            object: Identifier[79,83] name="Math"
            property: Identifier[84,89] name="round"
          arguments: Literal[90,93] value=1.5 raw="1.5"
        elements[2]: CallExpression[95,109]
          callee: MemberExpression[95,104]
            object: Identifier[95,99] name="Math"
            property: Identifier[100,104] name="ceil"
          arguments: Literal[105,108] value=1.5 raw="1.5"
        elements[3]: CallExpression[110,125]
          callee: MemberExpression[110,120]
            object: Identifier[110,114] name="Math"
            property: Identifier[115,120] name="floor"
          arguments: Literal[121,124] value=1.5 raw="1.5"
```

## prints {"mode":"beautify"}: code

```
({ abs: Math.abs } = { abs: f });
[...Math.round] = [];
({ ...Math.ceil } = o);
x = [Math.abs(-1), Math.round(1.5), Math.ceil(1.5), Math.floor(1.5)];
```

## prints {"mode":"minify"}: code

```
({abs:Math.abs}={abs:f});[...Math.round]=[];({...Math.ceil}=o);x=[Math.abs(-1),Math.round(1.5),Math.ceil(1.5),Math.floor(1.5)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
({abs:Math.abs}={abs:f}),[...Math.round]=[],({...Math.ceil}=o),x=[Math.abs(-1),Math.round(1.5),Math.ceil(1.5),1];
```

## prints {"mode":"copy"}: code

```
({abs:Math.abs}={abs:f});[...Math.round]=[];({...Math.ceil}=o);x=[Math.abs(-1),Math.round(1.5),Math.ceil(1.5),Math.floor(1.5)]
```
