## tokenizes: tokens

```
name[0,5] ?[6,7] this[8,12] .[12,13] name[13,18] .[18,19] name[19,28] ?[29,30] string[31,50|32,49]="partially visible" :[51,52] string[53,61|54,60]="hidden" :[62,63] null[64,68] ;[68,69] name[70,75] ?[76,77] this[78,82] .[82,83] name[83,88] .[88,89] name[89,98] &&[99,101] name[102,118] ?[119,120] string[121,140|122,139]="partially visible" :[141,142] string[143,151|144,150]="hidden" :[152,153] null[154,158] ;[158,159] name[161,162] =>[163,165] name[166,167] ?[168,169] ([170,171] )[171,172] =>[173,175] {[176,177] name[177,178] }[178,179] :[180,181] ([182,183] )[183,184] =>[185,187] {[188,189] name[189,190] }[190,191] name[192,193] =>[194,196] name[197,198] ?[199,200] name[201,202] :[203,204] name[205,206] name[207,208] =>[209,211] name[212,213] ?[214,215] name[216,282] :[283,284] name[285,286] end=287
```

## parses: tree

```
Program[0,287] sourceType="module"
  body[0]: ExpressionStatement[0,69]
    expression: ConditionalExpression[0,68]
      test: Identifier[0,5] name="debug"
      consequent: ConditionalExpression[8,61]
        test: MemberExpression[8,28]
          object: MemberExpression[8,18]
            object: ThisExpression[8,12]
            property: Identifier[13,18] name="state"
          property: Identifier[19,28] name="isVisible"
        consequent: Literal[31,50] value="partially visible" raw="\"partially visible\""
        alternate: Literal[53,61] value="hidden" raw="\"hidden\""
      alternate: Literal[64,68] raw="null"
  body[1]: ExpressionStatement[70,159]
    expression: ConditionalExpression[70,158]
      test: Identifier[70,75] name="debug"
      consequent: ConditionalExpression[78,151]
        test: LogicalExpression[78,118] operator="&&"
          left: MemberExpression[78,98]
            object: MemberExpression[78,88]
              object: ThisExpression[78,82]
              property: Identifier[83,88] name="state"
            property: Identifier[89,98] name="isVisible"
          right: Identifier[102,118] name="somethingComplex"
        consequent: Literal[121,140] value="partially visible" raw="\"partially visible\""
        alternate: Literal[143,151] value="hidden" raw="\"hidden\""
      alternate: Literal[154,158] raw="null"
  body[2]: ExpressionStatement[161,191]
    expression: ArrowFunctionExpression[161,191] expression
      params: Identifier[161,162] name="a"
      body: ConditionalExpression[166,191]
        test: Identifier[166,167] name="a"
        consequent: ArrowFunctionExpression[170,179]
          body: BlockStatement[176,179]
            body: ExpressionStatement[177,178]
              expression: Identifier[177,178] name="a"
        alternate: ArrowFunctionExpression[182,191]
          body: BlockStatement[188,191]
            body: ExpressionStatement[189,190]
              expression: Identifier[189,190] name="a"
  body[3]: ExpressionStatement[192,206]
    expression: ArrowFunctionExpression[192,206] expression
      params: Identifier[192,193] name="a"
      body: ConditionalExpression[197,206]
        test: Identifier[197,198] name="a"
        consequent: Identifier[201,202] name="a"
        alternate: Identifier[205,206] name="a"
  body[4]: ExpressionStatement[207,286]
    expression: ArrowFunctionExpression[207,286] expression
      params: Identifier[207,208] name="a"
      body: ConditionalExpression[212,286]
        test: Identifier[212,213] name="a"
        consequent: Identifier[216,282] name="aasdasdasdasdasdasdaaasdasdasdasdasdasdasdasdasdasdasdasdasdaaaaaa"
        alternate: Identifier[285,286] name="a"
```

## prints {"mode":"beautify"}: code

```
debug ? this.state.isVisible ? "partially visible" : "hidden" : null;
debug ? this.state.isVisible &&
  somethingComplex ? "partially visible" : "hidden" : null;

(a) => a ? () => {
  a;
} : () => {
  a;
};
(a) => a ? a : a;
(
  a
) => a ? aasdasdasdasdasdasdaaasdasdasdasdasdasdasdasdasdasdasdasdasdaaaaaa : a;
```

## prints {"mode":"minify"}: code

```
debug?this.state.isVisible?"partially visible":"hidden":null;debug?this.state.isVisible&&somethingComplex?"partially visible":"hidden":null;a=>a?()=>{a}:()=>{a};a=>a?a:a;a=>a?aasdasdasdasdasdasdaaasdasdasdasdasdasdasdasdasdasdasdasdasdaaaaaa:a;
```

## prints {"mode":"copy"}: code

```
debug ? this.state.isVisible ? "partially visible" : "hidden" : null;
debug ? this.state.isVisible && somethingComplex ? "partially visible" : "hidden" : null;

a => a ? () => {a} : () => {a}
a => a ? a : a
a => a ? aasdasdasdasdasdasdaaasdasdasdasdasdasdasdasdasdasdasdasdasdaaaaaa : a

```
