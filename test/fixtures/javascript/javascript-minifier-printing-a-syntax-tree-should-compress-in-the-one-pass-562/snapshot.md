## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] ==/!=/===/!==[17,19] null[19,23] &&[23,25] name[25,26] .[26,27] name[27,28] ([28,29] )[29,30] ;[30,31] name[31,32] ==/!=/===/!==[32,34] null[34,38] ||[38,40] name[40,41] .[41,42] name[42,43] ([43,44] )[44,45] ;[45,46] null[46,50] ==/!=/===/!==[50,52] name[52,53] &&[53,55] name[55,56] [[56,57] num[57,58] ][58,59] ([59,60] )[60,61] ;[61,62] null[62,66] ==/!=/===/!==[66,68] name[68,69] ||[69,71] name[71,72] ([72,73] )[73,74] ;[74,75] if[75,77] ([77,78] name[78,79] ==/!=/===/!==[79,81] null[81,85] &&[85,87] name[87,88] .[88,89] name[89,90] )[90,91] name[91,92] ([92,93] )[93,94] ;[94,95] name[95,96] =[96,97] name[97,98] ==/!=/===/!==[98,100] null[100,104] &&[104,106] name[106,107] .[107,108] name[108,109] ;[109,110] name[110,111] ==/!=/===/!==[111,113] null[113,117] &&[117,119] name[119,120] .[120,121] name[121,122] `[122,123] template[123,123] `[123,124] ;[124,125] name[125,126] ==/!=/===/!==[126,128] null[128,132] &&[132,134] ([134,135] name[135,136] .[136,137] name[137,138] =[138,139] num[139,140] )[140,141] ;[141,142] name[142,143] ==/!=/===/!==[143,146] null[146,150] &&[150,152] name[152,153] .[153,154] name[154,155] ([155,156] )[156,157] ;[157,158] name[158,159] ==/!=/===/!==[159,161] null[161,165] &&[165,167] name[167,168] .[168,169] name[169,170] ([170,171] )[171,172] ;[172,173] name[173,174] ==/!=/===/!==[174,176] null[176,180] &&[180,182] name[182,183] ?.[183,185] name[185,186] ([186,187] )[187,188] ;[188,189] name[189,190] ==/!=/===/!==[190,192] null[192,196] &&[196,198] name[198,199] .[199,200] name[200,201] ?.[201,203] name[203,204] ;[204,205] name[205,206] ==/!=/===/!==[206,208] null[208,212] &&[212,214] name[214,216] .[216,217] name[217,218] }[218,219] end=219
```

## parses: tree

```
Program[0,219] sourceType="module"
  body: FunctionDeclaration[0,219]
    id: Identifier[9,10] name="k"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,219]
      body[0]: ExpressionStatement[16,31]
        expression: LogicalExpression[16,30] operator="&&"
          left: BinaryExpression[16,23] operator="!="
            left: Identifier[16,17] name="a"
            right: Literal[19,23] raw="null"
          right: CallExpression[25,30]
            callee: MemberExpression[25,28]
              object: Identifier[25,26] name="a"
              property: Identifier[27,28] name="b"
      body[1]: ExpressionStatement[31,46]
        expression: LogicalExpression[31,45] operator="||"
          left: BinaryExpression[31,38] operator="=="
            left: Identifier[31,32] name="a"
            right: Literal[34,38] raw="null"
          right: CallExpression[40,45]
            callee: MemberExpression[40,43]
              object: Identifier[40,41] name="a"
              property: Identifier[42,43] name="b"
      body[2]: ExpressionStatement[46,62]
        expression: LogicalExpression[46,61] operator="&&"
          left: BinaryExpression[46,53] operator="!="
            left: Literal[46,50] raw="null"
            right: Identifier[52,53] name="a"
          right: CallExpression[55,61]
            callee: MemberExpression[55,59] computed
              object: Identifier[55,56] name="a"
              property: Literal[57,58] value=0 raw="0"
      body[3]: ExpressionStatement[62,75]
        expression: LogicalExpression[62,74] operator="||"
          left: BinaryExpression[62,69] operator="=="
            left: Literal[62,66] raw="null"
            right: Identifier[68,69] name="a"
          right: CallExpression[71,74]
            callee: Identifier[71,72] name="a"
      body[4]: IfStatement[75,95]
        test: LogicalExpression[78,90] operator="&&"
          left: BinaryExpression[78,85] operator="!="
            left: Identifier[78,79] name="a"
            right: Literal[81,85] raw="null"
          right: MemberExpression[87,90]
            object: Identifier[87,88] name="a"
            property: Identifier[89,90] name="b"
        consequent: ExpressionStatement[91,95]
          expression: CallExpression[91,94]
            callee: Identifier[91,92] name="f"
      body[5]: ExpressionStatement[95,110]
        expression: AssignmentExpression[95,109] operator="="
          left: Identifier[95,96] name="x"
          right: LogicalExpression[97,109] operator="&&"
            left: BinaryExpression[97,104] operator="!="
              left: Identifier[97,98] name="a"
              right: Literal[100,104] raw="null"
            right: MemberExpression[106,109]
              object: Identifier[106,107] name="a"
              property: Identifier[108,109] name="b"
      body[6]: ExpressionStatement[110,125]
        expression: LogicalExpression[110,124] operator="&&"
          left: BinaryExpression[110,117] operator="!="
            left: Identifier[110,111] name="a"
            right: Literal[113,117] raw="null"
          right: TaggedTemplateExpression[119,124]
            tag: MemberExpression[119,122]
              object: Identifier[119,120] name="a"
              property: Identifier[121,122] name="b"
            quasi: TemplateLiteral[122,124]
              quasis: TemplateElement[123,123] value={"raw":"","cooked":""} tail
      body[7]: ExpressionStatement[125,142]
        expression: LogicalExpression[125,141] operator="&&"
          left: BinaryExpression[125,132] operator="!="
            left: Identifier[125,126] name="a"
            right: Literal[128,132] raw="null"
          right: AssignmentExpression[135,140] operator="="
            left: MemberExpression[135,138]
              object: Identifier[135,136] name="a"
              property: Identifier[137,138] name="b"
            right: Literal[139,140] value=1 raw="1"
      body[8]: ExpressionStatement[142,158]
        expression: LogicalExpression[142,157] operator="&&"
          left: BinaryExpression[142,150] operator="!=="
            left: Identifier[142,143] name="a"
            right: Literal[146,150] raw="null"
          right: CallExpression[152,157]
            callee: MemberExpression[152,155]
              object: Identifier[152,153] name="a"
              property: Identifier[154,155] name="b"
      body[9]: ExpressionStatement[158,173]
        expression: LogicalExpression[158,172] operator="&&"
          left: BinaryExpression[158,165] operator="!="
            left: Identifier[158,159] name="b"
            right: Literal[161,165] raw="null"
          right: CallExpression[167,172]
            callee: MemberExpression[167,170]
              object: Identifier[167,168] name="a"
              property: Identifier[169,170] name="b"
      body[10]: ExpressionStatement[173,189]
        expression: LogicalExpression[173,188] operator="&&"
          left: BinaryExpression[173,180] operator="!="
            left: Identifier[173,174] name="a"
            right: Literal[176,180] raw="null"
          right: ChainExpression[182,188]
            expression: CallExpression[182,188]
              callee: MemberExpression[182,186] optional
                object: Identifier[182,183] name="a"
                property: Identifier[185,186] name="b"
      body[11]: ExpressionStatement[189,205]
        expression: LogicalExpression[189,204] operator="&&"
          left: BinaryExpression[189,196] operator="!="
            left: Identifier[189,190] name="a"
            right: Literal[192,196] raw="null"
          right: ChainExpression[198,204]
            expression: MemberExpression[198,204] optional
              object: MemberExpression[198,201]
                object: Identifier[198,199] name="a"
                property: Identifier[200,201] name="b"
              property: Identifier[203,204] name="c"
      body[12]: ExpressionStatement[205,218]
        expression: LogicalExpression[205,218] operator="&&"
          left: BinaryExpression[205,212] operator="!="
            left: Identifier[205,206] name="a"
            right: Literal[208,212] raw="null"
          right: MemberExpression[214,218]
            object: Identifier[214,216] name="ab"
            property: Identifier[217,218] name="c"
```

## prints {"mode":"beautify"}: code

```
function k(a, b) {
  a != null && a.b();
  a == null || a.b();
  null != a && a[0]();
  null == a || a();
  if (a != null && a.b) f();
  x = a != null && a.b;
  a != null && a.b``;
  a != null && (a.b = 1);
  a !== null && a.b();
  b != null && a.b();
  a != null && a?.b();
  a != null && a.b?.c;
  a != null && ab.c;
}
```

## prints {"mode":"minify"}: code

```
function k(a,b){a!=null&&a.b();a==null||a.b();null!=a&&a[0]();null==a||a();if(a!=null&&a.b)f();x=a!=null&&a.b;a!=null&&a.b``;a!=null&&(a.b=1);a!==null&&a.b();b!=null&&a.b();a!=null&&a?.b();a!=null&&a.b?.c;a!=null&&ab.c}
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
function k(a,b){a?.b(),a?.b(),a?.[0](),a?.(),a?.b&&f(),x=a!=null&&a.b,a!=null&&a.b``,a!=null&&(a.b=1),a!==null&&a.b(),b!=null&&a.b(),a!=null&&a?.b(),a!=null&&a.b?.c,a!=null&&ab.c}
```

## prints {"mode":"copy"}: code

```
function k(a,b){a!=null&&a.b();a==null||a.b();null!=a&&a[0]();null==a||a();if(a!=null&&a.b)f();x=a!=null&&a.b;a!=null&&a.b``;a!=null&&(a.b=1);a!==null&&a.b();b!=null&&a.b();a!=null&&a?.b();a!=null&&a.b?.c;a!=null&&ab.c}
```
