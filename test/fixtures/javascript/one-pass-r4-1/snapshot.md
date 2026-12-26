## tokenizes: tokens

```
export[0,6] function[7,15] name[16,20] ([20,21] name[21,22] )[22,23] {[24,25] const[27,32] name[33,36] =[37,38] string[39,45|40,44]="_foo" ;[45,46] const[48,53] name[54,57] =[58,59] num[60,61] ;[61,62] const[64,69] name[70,74] =[75,76] string[77,82|78,81]="a-b" ;[82,83] const[85,90] {[91,92] [[93,94] name[94,97] ][97,98] :[98,99] name[100,106] }[107,108] =[109,110] name[111,112] ;[112,113] return[115,121] [[122,123] {[126,127] [[128,129] name[129,132] ][132,133] :[133,134] name[135,136] [[136,137] name[137,140] ][140,141] ,[141,142] name[143,144] :[144,145] name[146,152] }[153,154] ,[154,155] class[158,163] {[164,165] [[169,170] name[170,173] ][173,174] ([174,175] )[175,176] {[177,178] return[183,189] name[190,191] [[191,192] name[192,195] ][195,196] ;[196,197] }[201,202] name[206,212] [[213,214] name[214,217] ][217,218] =[219,220] num[221,222] ;[222,223] }[226,227] ,[227,228] name[231,232] [[232,233] name[233,236] ][236,237] ,[237,238] name[241,242] [[242,243] name[243,246] ][246,247] ,[247,248] name[251,252] [[252,253] name[253,257] ][257,258] ,[258,259] name[262,263] [[263,264] name[264,268] ][268,269] ,[269,270] {[273,274] [[275,276] name[276,280] ][280,281] :[281,282] num[283,284] }[285,286] ,[286,287] {[290,291] [[292,293] name[293,297] ][297,298] :[298,299] num[300,301] }[302,303] ,[303,304] name[307,308] .[308,309] name[309,310] ][312,313] ;[313,314] }[315,316] export[317,323] function[324,332] name[333,338] ([338,339] name[339,340] )[340,341] {[342,343] const[345,350] name[351,355] =[356,357] string[358,364|359,363]="_bar" ;[364,365] return[367,373] [[374,375] name[375,376] [[376,377] name[377,381] ][381,382] ,[382,383] name[384,385] [[385,386] name[386,390] ][390,391] ,[391,392] {[393,394] [[395,396] name[396,397] .[397,398] name[398,399] ][399,400] :[400,401] name[402,406] ,[406,407] name[408,409] :[409,410] name[411,415] }[416,417] ,[417,418] name[419,423] .[423,424] name[424,427] ,[427,428] name[429,433] [[433,434] name[434,435] .[435,436] name[436,437] ][437,438] ][438,439] ;[439,440] }[441,442] end=443
```

## parses: tree

```
Program[0,443] sourceType="module"
  body[0]: ExportNamedDeclaration[0,316]
    declaration: FunctionDeclaration[7,316]
      id: Identifier[16,20] name="keys"
      params: Identifier[21,22] name="o"
      body: BlockStatement[24,316]
        body[0]: VariableDeclaration[27,46] kind="const"
          declarations: VariableDeclarator[33,45]
            id: Identifier[33,36] name="KEY"
            init: Literal[39,45] value="_foo" raw="\"_foo\""
        body[1]: VariableDeclaration[48,62] kind="const"
          declarations: VariableDeclarator[54,61]
            id: Identifier[54,57] name="NUM"
            init: Literal[60,61] value=1 raw="1"
        body[2]: VariableDeclaration[64,83] kind="const"
          declarations: VariableDeclarator[70,82]
            id: Identifier[70,74] name="DASH"
            init: Literal[77,82] value="a-b" raw="\"a-b\""
        body[3]: VariableDeclaration[85,113] kind="const"
          declarations: VariableDeclarator[91,112]
            id: ObjectPattern[91,108]
              properties: Property[93,106] computed kind="init"
                key: Identifier[94,97] name="KEY"
                value: Identifier[100,106] name="picked"
            init: Identifier[111,112] name="o"
        body[4]: ReturnStatement[115,314]
          argument: ArrayExpression[122,313]
            elements[0]: ObjectExpression[126,154]
              properties[0]: Property[128,141] computed kind="init"
                key: Identifier[129,132] name="KEY"
                value: MemberExpression[135,141] computed
                  object: Identifier[135,136] name="o"
                  property: Identifier[137,140] name="KEY"
              properties[1]: Property[143,152] kind="init"
                key: Identifier[143,144] name="k"
                value: Identifier[146,152] name="picked"
            elements[1]: ClassExpression[158,227]
              body: ClassBody[164,227]
                body[0]: MethodDefinition[169,202] computed kind="method"
                  key: Identifier[170,173] name="KEY"
                  value: FunctionExpression[174,202]
                    body: BlockStatement[177,202]
                      body: ReturnStatement[183,197]
                        argument: MemberExpression[190,196] computed
                          object: Identifier[190,191] name="o"
                          property: Identifier[192,195] name="KEY"
                body[1]: PropertyDefinition[206,223] computed static
                  key: Identifier[214,217] name="KEY"
                  value: Literal[221,222] value=1 raw="1"
            elements[2]: MemberExpression[231,237] computed
              object: Identifier[231,232] name="o"
              property: Identifier[233,236] name="NUM"
            elements[3]: MemberExpression[241,247] computed
              object: Identifier[241,242] name="o"
              property: Identifier[243,246] name="NUM"
            elements[4]: MemberExpression[251,258] computed
              object: Identifier[251,252] name="o"
              property: Identifier[253,257] name="DASH"
            elements[5]: MemberExpression[262,269] computed
              object: Identifier[262,263] name="o"
              property: Identifier[264,268] name="DASH"
            elements[6]: ObjectExpression[273,286]
              properties: Property[275,284] computed kind="init"
                key: Identifier[276,280] name="DASH"
                value: Literal[283,284] value=1 raw="1"
            elements[7]: ObjectExpression[290,303]
              properties: Property[292,301] computed kind="init"
                key: Identifier[293,297] name="DASH"
                value: Literal[300,301] value=2 raw="2"
            elements[8]: MemberExpression[307,310]
              object: Identifier[307,308] name="o"
              property: Identifier[309,310] name="x"
  body[1]: ExportNamedDeclaration[317,442]
    declaration: FunctionDeclaration[324,442]
      id: Identifier[333,338] name="plain"
      params: Identifier[339,340] name="o"
      body: BlockStatement[342,442]
        body[0]: VariableDeclaration[345,365] kind="const"
          declarations: VariableDeclarator[351,364]
            id: Identifier[351,355] name="NAME"
            init: Literal[358,364] value="_bar" raw="\"_bar\""
        body[1]: ReturnStatement[367,440]
          argument: ArrayExpression[374,439]
            elements[0]: MemberExpression[375,382] computed
              object: Identifier[375,376] name="o"
              property: Identifier[377,381] name="NAME"
            elements[1]: MemberExpression[384,391] computed
              object: Identifier[384,385] name="o"
              property: Identifier[386,390] name="NAME"
            elements[2]: ObjectExpression[393,417]
              properties[0]: Property[395,406] computed kind="init"
                key: MemberExpression[396,399]
                  object: Identifier[396,397] name="o"
                  property: Identifier[398,399] name="x"
                value: Identifier[402,406] name="NAME"
              properties[1]: Property[408,415] kind="init"
                key: Identifier[408,409] name="k"
                value: Identifier[411,415] name="NAME"
            elements[3]: MemberExpression[419,427]
              object: Identifier[419,423] name="NAME"
              property: Identifier[424,427] name="big"
            elements[4]: MemberExpression[429,438] computed
              object: Identifier[429,433] name="NAME"
              property: MemberExpression[434,437]
                object: Identifier[434,435] name="o"
                property: Identifier[436,437] name="i"
```

## prints {"mode":"beautify"}: code

```
export function keys(o) {
  const KEY = "_foo";
  const NUM = 1;
  const DASH = "a-b";
  const { [KEY]: picked } = o;
  return [
    { [KEY]: o[KEY], k: picked },
    class {
      [KEY]() {
        return o[KEY];
      }
      static [KEY]=1;
    },
    o[NUM],
    o[NUM],
    o[DASH],
    o[DASH],
    { [DASH]: 1 },
    { [DASH]: 2 },
    o.x
  ];
}
export function plain(o) {
  const NAME = "_bar";
  return [o[NAME], o[NAME], { [o.x]: NAME, k: NAME }, NAME.big, NAME[o.i]];
}
```

## prints {"mode":"minify"}: code

```
export function keys(o){const KEY="_foo";const NUM=1;const DASH="a-b";const{[KEY]:picked}=o;return[{[KEY]:o[KEY],k:picked},class{[KEY](){return o[KEY]}static[KEY]=1},o[NUM],o[NUM],o[DASH],o[DASH],{[DASH]:1},{[DASH]:2},o.x]}export function plain(o){const NAME="_bar";return[o[NAME],o[NAME],{[o.x]:NAME,k:NAME},NAME.big,NAME[o.i]]}
```

## prints {"mode":"minify","compress":{"ecma":2022},"ecma":2022,"module":true}: code

```
export function keys(t){let{_foo:k}=t;return[{_foo:t._foo,k},class{_foo(){return t._foo}static _foo=1},t[1],t[1],t["a-b"],t["a-b"],{"a-b":1},{"a-b":2},t.x]}export function plain(t){return[t._bar,t._bar,{[t.x]:"_bar",k:"_bar"},"_bar".big,"_bar"[t.i]]}
```

## prints {"mode":"minify","compress":{"ecma":2022,"computed_props":false},"ecma":2022,"module":true}: code

```
export function keys(t){let n=`_foo`,{[n]:k}=t;return[{[n]:t[n],k},class{[n](){return t[n]}static[n]=1},t[1],t[1],t[`a-b`],t[`a-b`],{[`a-b`]:1},{[`a-b`]:2},t.x]}export function plain(t){return[t._bar,t._bar,{[t.x]:`_bar`,k:`_bar`},`_bar`.big,`_bar`[t.i]]}
```

## prints {"mode":"minify","compress":{"ecma":2022},"ecma":2022,"module":true,"mangle":{"properties":{"regex":{"regexp":"^_"}}}}: code

```
export function keys(t){let n=`_foo`,{[`_foo`]:k}=t;return[{[`_foo`]:t._foo,k},class{[`_foo`](){return t._foo}static[`_foo`]=1},t[1],t[1],t[`a-b`],t[`a-b`],{[`a-b`]:1},{[`a-b`]:2},t.x]}export function plain(t){return[t._bar,t._bar,{[t.x]:`_bar`,k:`_bar`},`_bar`.big,`_bar`[t.i]]}
```

## prints {"mode":"copy"}: code

```
export function keys(o) {
	const KEY = "_foo";
	const NUM = 1;
	const DASH = "a-b";
	const { [KEY]: picked } = o;
	return [
		{ [KEY]: o[KEY], k: picked },
		class {
			[KEY]() {
				return o[KEY];
			}
			static [KEY] = 1;
		},
		o[NUM],
		o[NUM],
		o[DASH],
		o[DASH],
		{ [DASH]: 1 },
		{ [DASH]: 2 },
		o.x
	];
}
export function plain(o) {
	const NAME = "_bar";
	return [o[NAME], o[NAME], { [o.x]: NAME, k: NAME }, NAME.big, NAME[o.i]];
}

```
