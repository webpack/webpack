## tokenizes: tokens

```
if[0,2] ([3,4] this[4,8] .[8,9] name[9,18] ([18,19] string[19,35|20,34]="dynamicImports" )[35,36] &&[37,39] this[40,44] .[44,45] name[45,54] ([54,55] )[55,56] .[56,57] name[57,61] )[61,62] {[63,64] }[64,65] if[67,69] ([70,71] this[71,75] .[75,76] name[76,85] ([85,86] string[86,102|87,101]="dynamicImports" )[102,103] &&[104,106] this[107,111] .[111,112] name[112,121] ([121,122] )[122,123] .[123,124] name[124,128] ==/!=/===/!==[129,132] name[133,135] .[135,136] name[136,145] )[145,146] {[147,148] }[148,149] if[151,153] ([154,155] this[155,159] .[159,160] name[160,169] ([169,170] string[170,186|171,185]="dynamicImports" )[186,187] &&[188,190] this[191,195] .[195,196] name[196,205] ([205,206] )[206,207] .[207,208] name[208,212] ==/!=/===/!==[213,216] name[217,219] .[219,220] name[220,229] .[229,230] name[230,235] )[235,236] {[237,238] }[238,239] if[241,243] ([244,245] name[245,281] ==/!=/===/!==[282,285] name[286,322] )[322,323] {[324,325] }[326,327] end=328
```

## parses: tree

```
Program[0,328] sourceType="module"
  body[0]: IfStatement[0,65]
    test: LogicalExpression[4,61] operator="&&"
      left: CallExpression[4,36]
        callee: MemberExpression[4,18]
          object: ThisExpression[4,8]
          property: Identifier[9,18] name="hasPlugin"
        arguments: Literal[19,35] value="dynamicImports" raw="\"dynamicImports\""
      right: MemberExpression[40,61]
        object: CallExpression[40,56]
          callee: MemberExpression[40,54]
            object: ThisExpression[40,44]
            property: Identifier[45,54] name="lookahead"
        property: Identifier[57,61] name="type"
    consequent: BlockStatement[63,65]
  body[1]: IfStatement[67,149]
    test: LogicalExpression[71,145] operator="&&"
      left: CallExpression[71,103]
        callee: MemberExpression[71,85]
          object: ThisExpression[71,75]
          property: Identifier[76,85] name="hasPlugin"
        arguments: Literal[86,102] value="dynamicImports" raw="\"dynamicImports\""
      right: BinaryExpression[107,145] operator="==="
        left: MemberExpression[107,128]
          object: CallExpression[107,123]
            callee: MemberExpression[107,121]
              object: ThisExpression[107,111]
              property: Identifier[112,121] name="lookahead"
          property: Identifier[124,128] name="type"
        right: MemberExpression[133,145]
          object: Identifier[133,135] name="tt"
          property: Identifier[136,145] name="parenLeft"
    consequent: BlockStatement[147,149]
  body[2]: IfStatement[151,239]
    test: LogicalExpression[155,235] operator="&&"
      left: CallExpression[155,187]
        callee: MemberExpression[155,169]
          object: ThisExpression[155,159]
          property: Identifier[160,169] name="hasPlugin"
        arguments: Literal[170,186] value="dynamicImports" raw="\"dynamicImports\""
      right: BinaryExpression[191,235] operator="==="
        left: MemberExpression[191,212]
          object: CallExpression[191,207]
            callee: MemberExpression[191,205]
              object: ThisExpression[191,195]
              property: Identifier[196,205] name="lookahead"
          property: Identifier[208,212] name="type"
        right: MemberExpression[217,235]
          object: MemberExpression[217,229]
            object: Identifier[217,219] name="tt"
            property: Identifier[220,229] name="parenLeft"
          property: Identifier[230,235] name="right"
    consequent: BlockStatement[237,239]
  body[3]: IfStatement[241,327]
    test: BinaryExpression[245,322] operator="==="
      left: Identifier[245,281] name="VeryVeryVeryVeryVeryVeryVeryVeryLong"
      right: Identifier[286,322] name="VeryVeryVeryVeryVeryVeryVeryVeryLong"
    consequent: BlockStatement[324,327]
```

## prints {"mode":"beautify"}: code

```
if (this.hasPlugin("dynamicImports") && this.lookahead().type) {}

if (
  this.hasPlugin("dynamicImports") && this.lookahead().type === tt.parenLeft
) {}

if (
  this.hasPlugin("dynamicImports") &&
    this.lookahead().type === tt.parenLeft.right
) {}

if (
  VeryVeryVeryVeryVeryVeryVeryVeryLong === VeryVeryVeryVeryVeryVeryVeryVeryLong
) {}
```

## prints {"mode":"minify"}: code

```
if(this.hasPlugin("dynamicImports")&&this.lookahead().type){}if(this.hasPlugin("dynamicImports")&&this.lookahead().type===tt.parenLeft){}if(this.hasPlugin("dynamicImports")&&this.lookahead().type===tt.parenLeft.right){}if(VeryVeryVeryVeryVeryVeryVeryVeryLong===VeryVeryVeryVeryVeryVeryVeryVeryLong){}
```

## prints {"mode":"copy"}: code

```
if (this.hasPlugin("dynamicImports") && this.lookahead().type) {}

if (this.hasPlugin("dynamicImports") && this.lookahead().type === tt.parenLeft) {}

if (this.hasPlugin("dynamicImports") && this.lookahead().type === tt.parenLeft.right) {}

if (VeryVeryVeryVeryVeryVeryVeryVeryLong === VeryVeryVeryVeryVeryVeryVeryVeryLong) {
}

```
