## tokenizes: tokens

```
new[0,3] ([4,5] name[5,12] .[12,13] name[13,18] ||[19,21] name[22,30] )[30,31] new[32,35] ([36,37] typeof[37,43] this[44,48] ==/!=/===/!==[49,51] string[52,62|53,61]="function" ?[63,64] this[65,69] :[70,71] name[72,76] ([76,77] )[77,78] )[78,79] new[80,83] ([84,85] name[85,94] ([94,95] )[95,96] )[96,97] .[97,98] name[98,102] ([102,103] name[103,104] ([104,105] )[105,106] )[106,107] ;[107,108] new[109,112] ([113,114] name[114,115] ([115,116] )[116,117] `[117,118] template[118,118] `[118,119] .[119,120] name[120,121] )[121,122] ([122,123] )[123,124] ;[124,125] new[126,129] name[130,131] [[131,132] name[132,133] ([133,134] )[134,135] .[135,136] name[136,137] ][137,138] .[138,139] name[139,140] ([140,141] )[141,142] ;[142,143] new[144,147] name[148,149] [[149,150] name[150,151] ([151,152] )[152,153] ][153,154] .[154,155] name[155,156] ([156,157] )[157,158] ;[158,159] new[160,163] ([164,165] name[165,166] ([166,167] )[167,168] .[168,169] name[169,170] )[170,171] ([171,172] )[172,173] ;[173,174] new[175,178] ([179,180] name[180,181] ([181,182] )[182,183] .[183,184] name[184,185] ([185,186] )[186,187] .[187,188] name[188,189] )[189,190] ([190,191] )[191,192] ;[192,193] new[194,197] ([198,199] name[199,200] `[200,201] template[201,201] `[201,202] ([202,203] )[203,204] )[204,205] ;[205,206] end=207
```

## parses: tree

```
Program[0,207] sourceType="module"
  body[0]: ExpressionStatement[0,31]
    expression: NewExpression[0,31]
      callee: LogicalExpression[5,30] operator="||"
        left: MemberExpression[5,18]
          object: Identifier[5,12] name="memoize"
          property: Identifier[13,18] name="Cache"
        right: Identifier[22,30] name="MapCache"
  body[1]: ExpressionStatement[32,79]
    expression: NewExpression[32,79]
      callee: ConditionalExpression[37,78]
        test: BinaryExpression[37,62] operator="=="
          left: UnaryExpression[37,48] prefix operator="typeof"
            argument: ThisExpression[44,48]
          right: Literal[52,62] value="function" raw="\"function\""
        consequent: ThisExpression[65,69]
        alternate: CallExpression[72,78]
          callee: Identifier[72,76] name="Dict"
  body[2]: ExpressionStatement[80,108]
    expression: NewExpression[80,107]
      callee: MemberExpression[84,102]
        object: CallExpression[85,96]
          callee: Identifier[85,94] name="createObj"
        property: Identifier[98,102] name="prop"
      arguments: CallExpression[103,106]
        callee: Identifier[103,104] name="a"
  body[3]: ExpressionStatement[109,125]
    expression: NewExpression[109,124]
      callee: MemberExpression[114,121]
        object: TaggedTemplateExpression[114,119]
          tag: CallExpression[114,117]
            callee: Identifier[114,115] name="x"
          quasi: TemplateLiteral[117,119]
            quasis: TemplateElement[118,118] value={"raw":"","cooked":""} tail
        property: Identifier[120,121] name="y"
  body[4]: ExpressionStatement[126,143]
    expression: NewExpression[126,142]
      callee: MemberExpression[130,140]
        object: MemberExpression[130,138] computed
          object: Identifier[130,131] name="e"
          property: MemberExpression[132,137]
            object: CallExpression[132,135]
              callee: Identifier[132,133] name="f"
            property: Identifier[136,137] name="x"
        property: Identifier[139,140] name="y"
  body[5]: ExpressionStatement[144,159]
    expression: NewExpression[144,158]
      callee: MemberExpression[148,156]
        object: MemberExpression[148,154] computed
          object: Identifier[148,149] name="e"
          property: CallExpression[150,153]
            callee: Identifier[150,151] name="f"
        property: Identifier[155,156] name="y"
  body[6]: ExpressionStatement[160,174]
    expression: NewExpression[160,173]
      callee: MemberExpression[165,170]
        object: CallExpression[165,168]
          callee: Identifier[165,166] name="a"
        property: Identifier[169,170] name="b"
  body[7]: ExpressionStatement[175,193]
    expression: NewExpression[175,192]
      callee: MemberExpression[180,189]
        object: CallExpression[180,187]
          callee: MemberExpression[180,185]
            object: CallExpression[180,183]
              callee: Identifier[180,181] name="a"
            property: Identifier[184,185] name="b"
        property: Identifier[188,189] name="c"
  body[8]: ExpressionStatement[194,206]
    expression: NewExpression[194,205]
      callee: CallExpression[199,204]
        callee: TaggedTemplateExpression[199,202]
          tag: Identifier[199,200] name="a"
          quasi: TemplateLiteral[200,202]
            quasis: TemplateElement[201,201] value={"raw":"","cooked":""} tail
```

## prints {"mode":"beautify"}: code

```
new (memoize.Cache || MapCache)();
new (typeof this == "function" ? this : Dict())();
new (createObj().prop)(a());
new (x()``.y)();
new (e[f().x].y)();
new (e[f()].y)();
new (a().b)();
new (a().b().c)();
new (a``())();
```

## prints {"mode":"minify"}: code

```
new(memoize.Cache||MapCache);new(typeof this=="function"?this:Dict());new(createObj().prop)(a());new(x()``.y);new(e[f().x].y);new(e[f()].y);new(a().b);new(a().b().c);new(a``());
```

## prints {"mode":"copy"}: code

```
new (memoize.Cache || MapCache)
new (typeof this == "function" ? this : Dict())
new (createObj()).prop(a());
new (x()``.y)();
new e[f().x].y();
new e[f()].y();
new (a().b)();
new (a().b().c)();
new (a``());

```
