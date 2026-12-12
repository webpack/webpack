## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,15] }[16,17] ;[17,18] name[19,20] =[21,22] {[23,24] name[25,34] :[34,35] name[36,45] }[46,47] ;[47,48] name[49,50] =[51,52] {[53,54] string[55,66|56,65]="__proto__" :[66,67] name[68,69] }[70,71] ;[71,72] name[73,74] =[75,76] {[77,78] name[79,88] :[88,89] name[90,91] }[92,93] ;[93,94] name[95,96] =[97,98] {[99,100] [[101,102] string[102,113|103,112]="__proto__" ][113,114] :[114,115] name[116,117] }[118,119] ;[119,120] ([121,122] {[122,123] name[124,133] }[134,135] =[136,137] name[138,139] )[139,140] ;[140,141] ([142,143] {[143,144] name[145,154] :[154,155] name[156,157] }[158,159] =[160,161] name[162,163] )[163,164] ;[164,165] name[166,167] =[168,169] {[170,171] name[172,181] ([181,182] )[182,183] {[184,185] }[185,186] }[187,188] ;[188,189] name[190,191] =[192,193] {[194,195] name[196,199] name[200,209] ([209,210] )[210,211] {[212,213] }[213,214] }[215,216] ;[216,217] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,17]
        properties: Property[6,15] shorthand kind="init"
          key: Identifier[6,15] name="__proto__"
          value: Identifier[6,15] name="__proto__"
  body[1]: ExpressionStatement[19,48]
    expression: AssignmentExpression[19,47] operator="="
      left: Identifier[19,20] name="x"
      right: ObjectExpression[23,47]
        properties: Property[25,45] kind="init"
          key: Identifier[25,34] name="__proto__"
          value: Identifier[36,45] name="__proto__"
  body[2]: ExpressionStatement[49,72]
    expression: AssignmentExpression[49,71] operator="="
      left: Identifier[49,50] name="x"
      right: ObjectExpression[53,71]
        properties: Property[55,69] kind="init"
          key: Literal[55,66] value="__proto__" raw="'__proto__'"
          value: Identifier[68,69] name="a"
  body[3]: ExpressionStatement[73,94]
    expression: AssignmentExpression[73,93] operator="="
      left: Identifier[73,74] name="x"
      right: ObjectExpression[77,93]
        properties: Property[79,91] kind="init"
          key: Identifier[79,88] name="__proto__"
          value: Identifier[90,91] name="a"
  body[4]: ExpressionStatement[95,120]
    expression: AssignmentExpression[95,119] operator="="
      left: Identifier[95,96] name="x"
      right: ObjectExpression[99,119]
        properties: Property[101,117] computed kind="init"
          key: Literal[102,113] value="__proto__" raw="'__proto__'"
          value: Identifier[116,117] name="a"
  body[5]: ExpressionStatement[121,141]
    expression: AssignmentExpression[122,139] operator="="
      left: ObjectPattern[122,135]
        properties: Property[124,133] shorthand kind="init"
          key: Identifier[124,133] name="__proto__"
          value: Identifier[124,133] name="__proto__"
      right: Identifier[138,139] name="a"
  body[6]: ExpressionStatement[142,165]
    expression: AssignmentExpression[143,163] operator="="
      left: ObjectPattern[143,159]
        properties: Property[145,157] kind="init"
          key: Identifier[145,154] name="__proto__"
          value: Identifier[156,157] name="b"
      right: Identifier[162,163] name="a"
  body[7]: ExpressionStatement[166,189]
    expression: AssignmentExpression[166,188] operator="="
      left: Identifier[166,167] name="x"
      right: ObjectExpression[170,188]
        properties: Property[172,186] method kind="init"
          key: Identifier[172,181] name="__proto__"
          value: FunctionExpression[181,186]
            body: BlockStatement[184,186]
  body[8]: ExpressionStatement[190,217]
    expression: AssignmentExpression[190,216] operator="="
      left: Identifier[190,191] name="x"
      right: ObjectExpression[194,216]
        properties: Property[196,214] kind="get"
          key: Identifier[200,209] name="__proto__"
          value: FunctionExpression[209,214]
            body: BlockStatement[212,214]
```

## prints {"mode":"beautify"}: code

```
x = { ["__proto__"]: __proto__ };
x = { __proto__: __proto__ };
x = { __proto__: a };
x = { __proto__: a };
x = { ["__proto__"]: a };
({ __proto__ } = a);
({ __proto__: b } = a);
x = { __proto__() {} };
x = { get __proto__() {} };
```

## prints {"mode":"minify"}: code

```
x={["__proto__"]:__proto__};x={__proto__:__proto__};x={__proto__:a};x={__proto__:a};x={["__proto__"]:a};({__proto__}=a);({__proto__:b}=a);x={__proto__(){}};x={get __proto__(){}};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x={["__proto__"]:__proto__},x={__proto__:__proto__},x={__proto__:a},x={__proto__:a},x={["__proto__"]:a},({__proto__}=a),({__proto__:b}=a),x={__proto__(){}},x={get __proto__(){}};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x={["__proto__"]:__proto__},x={__proto__:__proto__},x={__proto__:a},x={__proto__:a},x={["__proto__"]:a},({__proto__}=a),({__proto__:b}=a),x={__proto__(){}},x={get __proto__(){}};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x={__proto__},x={__proto__:__proto__},x={'__proto__':a},x={__proto__:a},x={['__proto__']:a},({__proto__}=a),({__proto__:b}=a),x={__proto__(){}},x={get __proto__(){}};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x={["__proto__"]:__proto__},x={__proto__:__proto__},x={__proto__:a},x={__proto__:a},x={["__proto__"]:a},({__proto__}=a),({__proto__:b}=a),x={__proto__(){}},x={get __proto__(){}}

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x={__proto__},x={__proto__:__proto__},x={__proto__:a},x={__proto__:a},x={[`__proto__`]:a},({__proto__}=a),({__proto__:b}=a),x={__proto__(){}},x={get __proto__(){}};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x={__proto__},x={__proto__:__proto__},x={__proto__:a},x={__proto__:a},x={[`__proto__`]:a},({__proto__}=a),({__proto__:b}=a),x={__proto__(){}},x={get __proto__(){}};
```

## prints {"mode":"copy"}: code

```
x = { __proto__ }; x = { __proto__: __proto__ }; x = { '__proto__': a }; x = { __proto__: a }; x = { ['__proto__']: a }; ({ __proto__ } = a); ({ __proto__: b } = a); x = { __proto__() {} }; x = { get __proto__() {} };
```
