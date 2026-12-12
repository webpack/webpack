## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] [[8,9] class[9,14] {[15,16] }[16,17] ,[17,18] class[19,24] {[25,26] }[26,27] ][27,28] ;[28,29] var[30,33] name[34,35] =[36,37] num[38,39] ;[39,40] var[41,44] name[45,46] =[47,48] num[49,50] ;[50,51] var[52,55] name[56,57] =[58,59] num[60,61] ;[61,62] var[63,66] name[67,68] =[69,70] class[71,76] extends[77,84] name[85,86] [[86,87] name[87,88] ?[89,90] num[91,92] :[93,94] num[95,96] ][96,97] {[98,99] }[99,100] /[101,102] name[103,104] /[105,106] name[107,108] ;[108,109] var[110,113] name[114,115] =[116,117] class[119,124] name[125,126] extends[127,134] name[135,136] [[136,137] name[137,138] ?[139,140] num[141,142] :[143,144] num[145,146] ][146,147] {[148,149] name[152,153] ([153,154] )[154,155] {[156,157] return[161,167] name[168,169] ?[170,171] num[172,173] :[174,175] num[176,177] ;[177,178] }[181,182] }[184,185] /[186,187] name[189,190] /[191,192] name[194,195] ;[195,196] var[197,200] name[201,202] =[203,204] {[205,206] function[207,215] :[215,216] num[217,218] ,[218,219] class[220,225] :[225,226] num[227,228] }[229,230] ;[230,231] var[232,235] name[236,237] =[238,239] name[240,241] ?[242,243] name[244,245] .[245,246] function[246,254] /[255,256] name[257,258] :[259,260] name[261,262] .[262,263] class[263,268] /[269,270] name[271,272] ;[272,273] class[274,279] name[280,281] extends[282,289] name[290,291] [[291,292] name[292,293] ?[294,295] num[296,297] :[298,299] num[300,301] ][301,302] {[303,304] }[304,305] regexp[306,310|307,308|309,310]=/x/g .[310,311] name[311,315] ([315,316] string[316,319|317,318]="x" )[319,320] ;[320,321] end=322
```

## parses: tree

```
Program[0,322] sourceType="module"
  body[0]: VariableDeclaration[0,29] kind="var"
    declarations: VariableDeclarator[4,28]
      id: Identifier[4,5] name="A"
      init: ArrayExpression[8,28]
        elements[0]: ClassExpression[9,17]
          body: ClassBody[15,17]
        elements[1]: ClassExpression[19,27]
          body: ClassBody[25,27]
  body[1]: VariableDeclaration[30,40] kind="var"
    declarations: VariableDeclarator[34,39]
      id: Identifier[34,35] name="q"
      init: Literal[38,39] value=1 raw="1"
  body[2]: VariableDeclaration[41,51] kind="var"
    declarations: VariableDeclarator[45,50]
      id: Identifier[45,46] name="g"
      init: Literal[49,50] value=2 raw="2"
  body[3]: VariableDeclaration[52,62] kind="var"
    declarations: VariableDeclarator[56,61]
      id: Identifier[56,57] name="x"
      init: Literal[60,61] value=3 raw="3"
  body[4]: VariableDeclaration[63,109] kind="var"
    declarations: VariableDeclarator[67,108]
      id: Identifier[67,68] name="r"
      init: BinaryExpression[71,108] operator="/"
        left: BinaryExpression[71,104] operator="/"
          left: ClassExpression[71,100]
            superClass: MemberExpression[85,97] computed
              object: Identifier[85,86] name="A"
              property: ConditionalExpression[87,96]
                test: Identifier[87,88] name="q"
                consequent: Literal[91,92] value=0 raw="0"
                alternate: Literal[95,96] value=1 raw="1"
            body: ClassBody[98,100]
          right: Identifier[103,104] name="g"
        right: Identifier[107,108] name="x"
  body[5]: VariableDeclaration[110,196] kind="var"
    declarations: VariableDeclarator[114,195]
      id: Identifier[114,115] name="s"
      init: BinaryExpression[119,195] operator="/"
        left: BinaryExpression[119,190] operator="/"
          left: ClassExpression[119,185]
            id: Identifier[125,126] name="X"
            superClass: MemberExpression[135,147] computed
              object: Identifier[135,136] name="A"
              property: ConditionalExpression[137,146]
                test: Identifier[137,138] name="q"
                consequent: Literal[141,142] value=0 raw="0"
                alternate: Literal[145,146] value=1 raw="1"
            body: ClassBody[148,185]
              body: MethodDefinition[152,182] kind="method"
                key: Identifier[152,153] name="m"
                value: FunctionExpression[153,182]
                  body: BlockStatement[156,182]
                    body: ReturnStatement[161,178]
                      argument: ConditionalExpression[168,177]
                        test: Identifier[168,169] name="q"
                        consequent: Literal[172,173] value=1 raw="1"
                        alternate: Literal[176,177] value=2 raw="2"
          right: Identifier[189,190] name="g"
        right: Identifier[194,195] name="x"
  body[6]: VariableDeclaration[197,231] kind="var"
    declarations: VariableDeclarator[201,230]
      id: Identifier[201,202] name="o"
      init: ObjectExpression[205,230]
        properties[0]: Property[207,218] kind="init"
          key: Identifier[207,215] name="function"
          value: Literal[217,218] value=1 raw="1"
        properties[1]: Property[220,228] kind="init"
          key: Identifier[220,225] name="class"
          value: Literal[227,228] value=2 raw="2"
  body[7]: VariableDeclaration[232,273] kind="var"
    declarations: VariableDeclarator[236,272]
      id: Identifier[236,237] name="t"
      init: ConditionalExpression[240,272]
        test: Identifier[240,241] name="q"
        consequent: BinaryExpression[244,258] operator="/"
          left: MemberExpression[244,254]
            object: Identifier[244,245] name="o"
            property: Identifier[246,254] name="function"
          right: Identifier[257,258] name="g"
        alternate: BinaryExpression[261,272] operator="/"
          left: MemberExpression[261,268]
            object: Identifier[261,262] name="o"
            property: Identifier[263,268] name="class"
          right: Identifier[271,272] name="x"
  body[8]: ClassDeclaration[274,305]
    id: Identifier[280,281] name="Y"
    superClass: MemberExpression[290,302] computed
      object: Identifier[290,291] name="A"
      property: ConditionalExpression[292,301]
        test: Identifier[292,293] name="q"
        consequent: Literal[296,297] value=0 raw="0"
        alternate: Literal[300,301] value=1 raw="1"
    body: ClassBody[303,305]
  body[9]: ExpressionStatement[306,321]
    expression: CallExpression[306,320]
      callee: MemberExpression[306,315]
        object: Literal[306,310] raw="/x/g"
        property: Identifier[311,315] name="test"
      arguments: Literal[316,319] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
var A = [class {}, class {}];
var q = 1;
var g = 2;
var x = 3;
var r = class extends A[q ? 0 : 1] {} / g / x;
var s =
  class X extends A[q ? 0 : 1] {
    m() {
      return q ? 1 : 2;
    }
  } /
  g /
  x;
var o = { function: 1, class: 2 };
var t = q ? o.function / g : o.class / x;
class Y extends A[q ? 0 : 1] {}
/x/g.test("x");
```

## prints {"mode":"minify"}: code

```
var A=[class{},class{}];var q=1;var g=2;var x=3;var r=class extends A[q?0:1]{}/g/x;var s=class X extends A[q?0:1]{m(){return q?1:2}}/g/x;var o={function:1,class:2};var t=q?o.function/g:o.class/x;class Y extends A[q?0:1]{}/x/g.test("x");
```

## prints {"mode":"copy"}: code

```
var A = [class {}, class {}];
var q = 1;
var g = 2;
var x = 3;
var r = class extends A[q ? 0 : 1] {} / g / x;
var s =
	class X extends A[q ? 0 : 1] {
		m() {
			return q ? 1 : 2;
		}
	} /
	g /
	x;
var o = { function: 1, class: 2 };
var t = q ? o.function / g : o.class / x;
class Y extends A[q ? 0 : 1] {}
/x/g.test("x");

```
