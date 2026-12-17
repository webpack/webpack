## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] name[27,28] ;[28,29] name[30,35] ([36,37] name[37,38] ?[39,40] name[41,42] :[43,44] name[45,46] )[46,47] ;[47,48] name[49,54] ([55,56] name[56,57] ,[57,58] name[59,60] )[60,61] ;[61,62] name[63,68] name[69,70] .[70,71] name[71,72] ;[72,73] name[74,79] name[80,81] ([81,82] )[82,83] ;[83,84] name[85,90] +/-[91,92] name[92,93] ;[93,94] name[95,100] num[101,102] ;[102,103] name[104,109] name[110,115] name[116,117] ;[117,118] name[119,124] {[125,126] }[126,127] ;[127,128] name[129,134] ([135,136] ([136,137] )[137,138] =>[139,141] num[142,143] )[143,144] ;[144,145] name[146,151] new[152,155] name[156,157] ([157,158] )[158,159] ;[159,160] name[161,166] this[167,171] ;[171,172] name[173,178] ([179,180] name[180,181] +/-[182,183] name[184,185] )[185,186] ;[186,187] name[188,193] `[194,195] template[195,196] `[196,197] ;[197,198] ([199,200] name[200,205] name[206,207] )[207,208] .[208,209] name[209,210] ;[210,211] ([212,213] name[213,218] name[219,220] )[220,221] ([221,222] )[222,223] ;[223,224] ([225,226] name[226,231] name[232,233] )[233,234] **[235,237] name[238,239] ;[239,240] +/-[241,242] name[242,247] name[248,249] ;[249,250] ([251,252] name[252,257] name[258,259] )[259,260] `[260,261] template[261,262] `[262,263] ;[263,264] name[265,270] name[271,272] ?.[272,274] name[274,275] ;[275,276] name[277,282] ([283,284] name[284,285] =[286,287] name[288,289] )[289,290] ;[290,291] name[292,297] import[298,304] ([304,305] string[305,308|306,307]="x" )[308,309] ;[309,310] }[311,312] end=312
```

## parses: tree

```
Program[0,312] sourceType="module"
  body: FunctionDeclaration[0,312] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,312]
      body[0]: ExpressionStatement[21,29]
        expression: AwaitExpression[21,28]
          argument: Identifier[27,28] name="a"
      body[1]: ExpressionStatement[30,48]
        expression: AwaitExpression[30,47]
          argument: ConditionalExpression[37,46]
            test: Identifier[37,38] name="a"
            consequent: Identifier[41,42] name="b"
            alternate: Identifier[45,46] name="c"
      body[2]: ExpressionStatement[49,62]
        expression: AwaitExpression[49,61]
          argument: SequenceExpression[56,60]
            expressions[0]: Identifier[56,57] name="a"
            expressions[1]: Identifier[59,60] name="b"
      body[3]: ExpressionStatement[63,73]
        expression: AwaitExpression[63,72]
          argument: MemberExpression[69,72]
            object: Identifier[69,70] name="a"
            property: Identifier[71,72] name="b"
      body[4]: ExpressionStatement[74,84]
        expression: AwaitExpression[74,83]
          argument: CallExpression[80,83]
            callee: Identifier[80,81] name="f"
      body[5]: ExpressionStatement[85,94]
        expression: AwaitExpression[85,93]
          argument: UnaryExpression[91,93] prefix operator="-"
            argument: Identifier[92,93] name="a"
      body[6]: ExpressionStatement[95,103]
        expression: AwaitExpression[95,102]
          argument: Literal[101,102] value=1 raw="1"
      body[7]: ExpressionStatement[104,118]
        expression: AwaitExpression[104,117]
          argument: AwaitExpression[110,117]
            argument: Identifier[116,117] name="a"
      body[8]: ExpressionStatement[119,128]
        expression: AwaitExpression[119,127]
          argument: ObjectExpression[125,127]
      body[9]: ExpressionStatement[129,145]
        expression: AwaitExpression[129,144]
          argument: ArrowFunctionExpression[136,143] expression
            body: Literal[142,143] value=1 raw="1"
      body[10]: ExpressionStatement[146,160]
        expression: AwaitExpression[146,159]
          argument: NewExpression[152,159]
            callee: Identifier[156,157] name="A"
      body[11]: ExpressionStatement[161,172]
        expression: AwaitExpression[161,171]
          argument: ThisExpression[167,171]
      body[12]: ExpressionStatement[173,187]
        expression: AwaitExpression[173,186]
          argument: BinaryExpression[180,185] operator="+"
            left: Identifier[180,181] name="a"
            right: Identifier[184,185] name="b"
      body[13]: ExpressionStatement[188,198]
        expression: AwaitExpression[188,197]
          argument: TemplateLiteral[194,197]
            quasis: TemplateElement[195,196] value={"raw":"x","cooked":"x"} tail
      body[14]: ExpressionStatement[199,211]
        expression: MemberExpression[199,210]
          object: AwaitExpression[200,207]
            argument: Identifier[206,207] name="a"
          property: Identifier[209,210] name="b"
      body[15]: ExpressionStatement[212,224]
        expression: CallExpression[212,223]
          callee: AwaitExpression[213,220]
            argument: Identifier[219,220] name="a"
      body[16]: ExpressionStatement[225,240]
        expression: BinaryExpression[225,239] operator="**"
          left: AwaitExpression[226,233]
            argument: Identifier[232,233] name="a"
          right: Identifier[238,239] name="b"
      body[17]: ExpressionStatement[241,250]
        expression: UnaryExpression[241,249] prefix operator="-"
          argument: AwaitExpression[242,249]
            argument: Identifier[248,249] name="a"
      body[18]: ExpressionStatement[251,264]
        expression: TaggedTemplateExpression[251,263]
          tag: AwaitExpression[252,259]
            argument: Identifier[258,259] name="a"
          quasi: TemplateLiteral[260,263]
            quasis: TemplateElement[261,262] value={"raw":"x","cooked":"x"} tail
      body[19]: ExpressionStatement[265,276]
        expression: AwaitExpression[265,275]
          argument: ChainExpression[271,275]
            expression: MemberExpression[271,275] optional
              object: Identifier[271,272] name="a"
              property: Identifier[274,275] name="b"
      body[20]: ExpressionStatement[277,291]
        expression: AwaitExpression[277,290]
          argument: AssignmentExpression[284,289] operator="="
            left: Identifier[284,285] name="a"
            right: Identifier[288,289] name="b"
      body[21]: ExpressionStatement[292,310]
        expression: AwaitExpression[292,309]
          argument: ImportExpression[298,309]
            source: Literal[305,308] value="x" raw="'x'"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await a;
  await (a ? b : c);
  await (a, b);
  await a.b;
  await f();
  await -a;
  await 1;
  await await a;
  await {};
  await (() => 1);
  await new A();
  await (this);
  await (a + b);
  await (`x`);
  (await a).b;
  (await a)();
  (await a) ** b;
  -await a;
  (await a)`x`;
  await (a?.b);
  await (a = b);
  await import("x");
}
```

## prints {"mode":"minify"}: code

```
async function f(){await a;await(a?b:c);await(a,b);await a.b;await f();await-a;await 1;await await a;await{};await(()=>1);await new A;await(this);await(a+b);await(`x`);(await a).b;(await a)();(await a)**b;-await a;(await a)`x`;await(a?.b);await(a=b);await import("x")}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
async function f(){await a,await(a?b:c),a,await b,await a.b,await f(),await-a,await 1,await await a,await{},await(()=>1),await new A,await(this),await(a+b),await("x"),(await a).b,(await a)(),(await a)**b,-await a,(await a)`x`,await(a?.b),await(a=b),await import("x")}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
async function f(){await a,await(a?b:c),a,await b,await a.b,await f(),await-a,await 1,await await a,await{},await(()=>1),await new A,await(this),await(a+b),await("x"),(await a).b,(await a)(),(await a)**b,-await a,(await a)`x`,await(a?.b),await(a=b),await import("x")}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
async function f(){await a,await(a?b:c),a,await b,await a.b,await f(),await-a,await 1,await await a,await{},await(()=>1),await new A,await(this),await(a+b),await(`x`),(await a).b,(await a)(),(await a)**b,-await a,(await a)`x`,await(a?.b),await(a=b),await import('x')}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
async function f(){await a,await(a?b:c),a,await b,await a.b,await f(),await-a,await 1,await await a,await{},await(()=>1),await new A,await(this),await(a+b),await("x"),(await a).b,(await a)(),(await a)**b,-(await a),(await a)`x`,await(a?.b),await(a=b),await import("x")}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
async function f(){await a,await(a?b:c),a,await b,await a.b,await f(),await-a,await 1,await await a,await{},await(()=>1),await new A,await(this),await(a+b),await(`x`),(await a).b,(await a)(),(await a)**b,-await a,(await a)`x`,await(a?.b),await(a=b),await import("x")}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
async function f(){await a,await(a?b:c),a,await b,await a.b,await f(),await-a,await 1,await await a,await{},await(()=>1),await new A,await(this),await(a+b),await(`x`),(await a).b,(await a)(),(await a)**b,-await a,(await a)`x`,await(a?.b),await(a=b),await import("x")}
```

## prints {"mode":"copy"}: code

```
async function f() { await a; await (a ? b : c); await (a, b); await a.b; await f(); await -a; await 1; await await a; await {}; await (() => 1); await new A(); await this; await (a + b); await `x`; (await a).b; (await a)(); (await a) ** b; -await a; (await a)`x`; await a?.b; await (a = b); await import('x'); }
```
