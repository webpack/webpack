## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[27,35] =[36,37] name[38,46] ;[46,47] ++/--[60,62] name[62,70] ;[70,71] name[84,92] ++/--[92,94] ;[94,95] name[108,111] _=[112,114] name[115,118] ;[118,119] ++/--[132,134] name[134,137] ;[137,138] name[151,154] ++/--[154,156] ;[156,157] name[170,179] _=[180,182] name[183,192] ;[192,193] ++/--[206,208] name[208,217] ;[217,218] name[231,240] ++/--[240,242] ;[242,243] }[252,253] end=254
```

## parses: tree

```
Program[0,254] sourceType="module"
  body: FunctionDeclaration[0,253]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,253]
      body[0]: ExpressionStatement[27,47]
        expression: AssignmentExpression[27,46] operator="="
          left: Identifier[27,35] name="Infinity"
          right: Identifier[38,46] name="Infinity"
      body[1]: ExpressionStatement[60,71]
        expression: UpdateExpression[60,70] prefix operator="++"
          argument: Identifier[62,70] name="Infinity"
      body[2]: ExpressionStatement[84,95]
        expression: UpdateExpression[84,94] operator="--"
          argument: Identifier[84,92] name="Infinity"
      body[3]: ExpressionStatement[108,119]
        expression: AssignmentExpression[108,118] operator="*="
          left: Identifier[108,111] name="NaN"
          right: Identifier[115,118] name="NaN"
      body[4]: ExpressionStatement[132,138]
        expression: UpdateExpression[132,137] prefix operator="++"
          argument: Identifier[134,137] name="NaN"
      body[5]: ExpressionStatement[151,157]
        expression: UpdateExpression[151,156] operator="--"
          argument: Identifier[151,154] name="NaN"
      body[6]: ExpressionStatement[170,193]
        expression: AssignmentExpression[170,192] operator="|="
          left: Identifier[170,179] name="undefined"
          right: Identifier[183,192] name="undefined"
      body[7]: ExpressionStatement[206,218]
        expression: UpdateExpression[206,217] prefix operator="++"
          argument: Identifier[208,217] name="undefined"
      body[8]: ExpressionStatement[231,243]
        expression: UpdateExpression[231,242] operator="--"
          argument: Identifier[231,240] name="undefined"
```

## prints {"mode":"beautify"}: code

```
function f() {
  Infinity = Infinity;
  ++Infinity;
  Infinity--;
  NaN *= NaN;
  ++NaN;
  NaN--;
  undefined |= undefined;
  ++undefined;
  undefined--;
}
```

## prints {"mode":"minify"}: code

```
function f(){Infinity=Infinity;++Infinity;Infinity--;NaN*=NaN;++NaN;NaN--;undefined|=undefined;++undefined;undefined--}
```

## prints {"compress":{"defaults":false},"mangle":false,"format":{"beautify":true},"mode":"minify"}: code

```
function f(){Infinity=Infinity;Infinity++;Infinity--;NaN*=NaN;NaN++;NaN--;undefined|=undefined;undefined++;undefined--}
```

## prints {"mode":"copy"}: code

```
function f() {
            Infinity = Infinity;
            ++Infinity;
            Infinity--;
            NaN *= NaN;
            ++NaN;
            NaN--;
            undefined |= undefined;
            ++undefined;
            undefined--;
        }

```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
function f(){Infinity=Infinity;Infinity++;Infinity--;NaN*=NaN;NaN++;NaN--;undefined|=undefined;undefined++;undefined--}
```
