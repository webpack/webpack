## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] [[8,9] ][9,10] ;[10,11] function[12,20] name[21,22] ([22,23] name[23,24] )[24,25] {[26,27] }[27,28] function[29,37] name[38,41] ([41,42] )[42,43] {[44,45] name[47,48] ([48,49] ([49,50] name[50,51] .[51,52] name[52,56] ([56,57] string[57,60|58,59]="a" )[60,61] ,[61,62] num[63,64] )[64,65] )[65,66] ;[66,67] name[69,70] ([70,71] ([71,72] name[72,73] .[73,74] name[74,78] ([78,79] string[79,82|80,81]="b" )[82,83] ,[83,84] num[85,86] )[86,87] ,[87,88] ([89,90] name[90,91] .[91,92] name[92,96] ([96,97] string[97,100|98,99]="c" )[100,101] ,[101,102] num[103,104] )[104,105] )[105,106] ;[106,107] [[109,110] ([110,111] name[111,112] .[112,113] name[113,117] ([117,118] string[118,121|119,120]="d" )[121,122] ,[122,123] num[124,125] )[125,126] ,[126,127] ([128,129] name[129,130] .[130,131] name[131,135] ([135,136] string[136,139|137,138]="f" )[139,140] ,[140,141] num[142,143] )[143,144] ][144,145] ;[145,146] ([148,149] {[149,150] name[151,152] :[152,153] ([154,155] name[155,156] .[156,157] name[157,161] ([161,162] string[162,165|163,164]="g" )[165,166] ,[166,167] num[168,169] )[169,170] }[171,172] )[172,173] ;[173,174] }[175,176] name[177,180] ([180,181] )[181,182] ;[182,183] var[184,187] name[188,189] =[190,191] {[192,193] name[195,198] name[199,200] ([200,201] )[201,202] {[203,204] name[207,208] .[208,209] name[209,213] ([213,214] string[214,219|215,218]="get" )[219,220] ;[220,221] return[224,230] num[231,232] ;[232,233] }[235,236] }[237,238] ;[238,239] name[240,241] ([241,242] ([242,243] name[243,244] .[244,245] name[245,249] ([249,250] string[250,253|251,252]="h" )[253,254] ,[254,255] name[256,257] .[257,258] name[258,259] )[259,260] )[260,261] ;[261,262] name[263,270] .[270,271] name[271,274] ([274,275] name[275,276] .[276,277] name[277,281] ([281,282] )[282,283] )[283,284] ;[284,285] end=286
```

## parses: tree

```
Program[0,286] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="e"
      init: ArrayExpression[8,10]
  body[1]: FunctionDeclaration[12,28]
    id: Identifier[21,22] name="t"
    params: Identifier[23,24] name="a"
    body: BlockStatement[26,28]
  body[2]: FunctionDeclaration[29,176]
    id: Identifier[38,41] name="run"
    body: BlockStatement[44,176]
      body[0]: ExpressionStatement[47,67]
        expression: CallExpression[47,66]
          callee: Identifier[47,48] name="t"
          arguments: SequenceExpression[50,64]
            expressions[0]: CallExpression[50,61]
              callee: MemberExpression[50,56]
                object: Identifier[50,51] name="e"
                property: Identifier[52,56] name="push"
              arguments: Literal[57,60] value="a" raw="\"a\""
            expressions[1]: Literal[63,64] value=1 raw="1"
      body[1]: ExpressionStatement[69,107]
        expression: CallExpression[69,106]
          callee: Identifier[69,70] name="t"
          arguments[0]: SequenceExpression[72,86]
            expressions[0]: CallExpression[72,83]
              callee: MemberExpression[72,78]
                object: Identifier[72,73] name="e"
                property: Identifier[74,78] name="push"
              arguments: Literal[79,82] value="b" raw="\"b\""
            expressions[1]: Literal[85,86] value=1 raw="1"
          arguments[1]: SequenceExpression[90,104]
            expressions[0]: CallExpression[90,101]
              callee: MemberExpression[90,96]
                object: Identifier[90,91] name="e"
                property: Identifier[92,96] name="push"
              arguments: Literal[97,100] value="c" raw="\"c\""
            expressions[1]: Literal[103,104] value=2 raw="2"
      body[2]: ExpressionStatement[109,146]
        expression: ArrayExpression[109,145]
          elements[0]: SequenceExpression[111,125]
            expressions[0]: CallExpression[111,122]
              callee: MemberExpression[111,117]
                object: Identifier[111,112] name="e"
                property: Identifier[113,117] name="push"
              arguments: Literal[118,121] value="d" raw="\"d\""
            expressions[1]: Literal[124,125] value=1 raw="1"
          elements[1]: SequenceExpression[129,143]
            expressions[0]: CallExpression[129,140]
              callee: MemberExpression[129,135]
                object: Identifier[129,130] name="e"
                property: Identifier[131,135] name="push"
              arguments: Literal[136,139] value="f" raw="\"f\""
            expressions[1]: Literal[142,143] value=2 raw="2"
      body[3]: ExpressionStatement[148,174]
        expression: ObjectExpression[149,172]
          properties: Property[151,170] kind="init"
            key: Identifier[151,152] name="k"
            value: SequenceExpression[155,169]
              expressions[0]: CallExpression[155,166]
                callee: MemberExpression[155,161]
                  object: Identifier[155,156] name="e"
                  property: Identifier[157,161] name="push"
                arguments: Literal[162,165] value="g" raw="\"g\""
              expressions[1]: Literal[168,169] value=1 raw="1"
  body[3]: ExpressionStatement[177,183]
    expression: CallExpression[177,182]
      callee: Identifier[177,180] name="run"
  body[4]: VariableDeclaration[184,239] kind="var"
    declarations: VariableDeclarator[188,238]
      id: Identifier[188,189] name="o"
      init: ObjectExpression[192,238]
        properties: Property[195,236] kind="get"
          key: Identifier[199,200] name="x"
          value: FunctionExpression[200,236]
            body: BlockStatement[203,236]
              body[0]: ExpressionStatement[207,221]
                expression: CallExpression[207,220]
                  callee: MemberExpression[207,213]
                    object: Identifier[207,208] name="e"
                    property: Identifier[209,213] name="push"
                  arguments: Literal[214,219] value="get" raw="\"get\""
              body[1]: ReturnStatement[224,233]
                argument: Literal[231,232] value=1 raw="1"
  body[5]: ExpressionStatement[240,262]
    expression: CallExpression[240,261]
      callee: Identifier[240,241] name="t"
      arguments: SequenceExpression[243,259]
        expressions[0]: CallExpression[243,254]
          callee: MemberExpression[243,249]
            object: Identifier[243,244] name="e"
            property: Identifier[245,249] name="push"
          arguments: Literal[250,253] value="h" raw="\"h\""
        expressions[1]: MemberExpression[256,259]
          object: Identifier[256,257] name="o"
          property: Identifier[258,259] name="x"
  body[6]: ExpressionStatement[263,285]
    expression: CallExpression[263,284]
      callee: MemberExpression[263,274]
        object: Identifier[263,270] name="console"
        property: Identifier[271,274] name="log"
      arguments: CallExpression[275,283]
        callee: MemberExpression[275,281]
          object: Identifier[275,276] name="e"
          property: Identifier[277,281] name="join"
```

## prints {"mode":"beautify"}: code

```
var e = [];
function t(a) {}
function run() {
  t((e.push("a"), 1));
  t((e.push("b"), 1), (e.push("c"), 2));
  [(e.push("d"), 1), (e.push("f"), 2)];
  ({ k: (e.push("g"), 1) });
}
run();
var o =
  {
    get x() {
      e.push("get");
      return 1;
    }
  };
t((e.push("h"), o.x));
console.log(e.join());
```

## prints {"mode":"minify"}: code

```
var e=[];function t(a){}function run(){t((e.push("a"),1));t((e.push("b"),1),(e.push("c"),2));[(e.push("d"),1),(e.push("f"),2)];({k:(e.push("g"),1)})}run();var o={get x(){e.push("get");return 1}};t((e.push("h"),o.x));console.log(e.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var e=[];function t(a){}e.push("a"),e.push("b"),e.push("c"),e.push("d"),e.push("f"),e.push("g");var o={get x(){return e.push("get"),1}};e.push("h"),o.x,console.log(e.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var e=[];function t(a){}function run(){t((e.push("a"),1)),t((e.push("b"),1),e.push("c")),e.push("d"),e.push("f"),e.push("g")}run();var o={get x(){return e.push("get"),1}};t((e.push("h"),o.x)),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
var e = [];
function t(a) {}
function run() {
	t((e.push("a"), 1));
	t((e.push("b"), 1), (e.push("c"), 2));
	[(e.push("d"), 1), (e.push("f"), 2)];
	({ k: (e.push("g"), 1) });
}
run();
var o = {
	get x() {
		e.push("get");
		return 1;
	}
};
t((e.push("h"), o.x));
console.log(e.join());

```
