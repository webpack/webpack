## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[11,12] string[12,20|13,19]="#field" ][20,21] =[22,23] num[24,25] ;[25,26] name[28,34] [[35,36] string[36,45|37,44]="#static" ][45,46] =[47,48] num[49,50] ;[50,51] [[53,54] string[54,63|55,62]="#method" ][63,64] ([64,65] )[65,66] {[67,68] return[71,77] num[78,79] ;[79,80] }[82,83] name[85,88] [[89,90] string[90,99|91,98]="#getter" ][99,100] ([100,101] )[101,102] {[103,104] return[107,113] num[114,115] ;[115,116] }[118,119] [[121,122] string[122,136|123,135]="#constructor" ][136,137] =[138,139] num[140,141] ;[141,142] name[144,150] [[151,152] string[152,166|153,165]="#constructor" ][166,167] ([167,168] )[168,169] {[170,171] return[174,180] num[181,182] ;[182,183] }[185,186] privateId[188,192|189,192]="own" =[193,194] num[195,196] ;[196,197] name[199,203] ([203,204] )[204,205] {[206,207] return[210,216] this[217,221] .[221,222] privateId[222,226|223,226]="own" +/-[227,228] this[229,233] [[233,234] string[234,242|235,241]="#field" ][242,243] ;[243,244] }[246,247] }[248,249] var[250,253] name[254,255] =[256,257] new[258,261] name[262,263] ([263,264] )[264,265] ;[265,266] name[267,274] .[274,275] name[275,278] ([278,279] name[281,287] .[287,288] name[288,292] ([292,293] name[293,294] )[294,295] .[295,296] name[296,300] ([300,301] )[301,302] ,[302,303] name[305,306] [[306,307] string[307,316|308,315]="#static" ][316,317] ,[317,318] name[320,321] [[321,322] string[322,331|323,330]="#method" ][331,332] ([332,333] )[333,334] ,[334,335] name[337,338] [[338,339] string[339,348|340,347]="#getter" ][348,349] ,[349,350] name[352,353] [[353,354] string[354,368|355,367]="#constructor" ][368,369] ([369,370] )[370,371] ,[371,372] name[374,375] .[375,376] name[376,380] ([380,381] )[381,382] )[383,384] ;[384,385] end=386
```

## parses: tree

```
Program[0,386] sourceType="module"
  body[0]: ClassDeclaration[0,249]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,249]
      body[0]: PropertyDefinition[11,26] computed
        key: Literal[12,20] value="#field" raw="\"#field\""
        value: Literal[24,25] value=1 raw="1"
      body[1]: PropertyDefinition[28,51] computed static
        key: Literal[36,45] value="#static" raw="\"#static\""
        value: Literal[49,50] value=2 raw="2"
      body[2]: MethodDefinition[53,83] computed kind="method"
        key: Literal[54,63] value="#method" raw="\"#method\""
        value: FunctionExpression[64,83]
          body: BlockStatement[67,83]
            body: ReturnStatement[71,80]
              argument: Literal[78,79] value=3 raw="3"
      body[3]: MethodDefinition[85,119] computed kind="get"
        key: Literal[90,99] value="#getter" raw="\"#getter\""
        value: FunctionExpression[100,119]
          body: BlockStatement[103,119]
            body: ReturnStatement[107,116]
              argument: Literal[114,115] value=4 raw="4"
      body[4]: PropertyDefinition[121,142] computed
        key: Literal[122,136] value="#constructor" raw="\"#constructor\""
        value: Literal[140,141] value=5 raw="5"
      body[5]: MethodDefinition[144,186] computed static kind="method"
        key: Literal[152,166] value="#constructor" raw="\"#constructor\""
        value: FunctionExpression[167,186]
          body: BlockStatement[170,186]
            body: ReturnStatement[174,183]
              argument: Literal[181,182] value=6 raw="6"
      body[6]: PropertyDefinition[188,197]
        key: PrivateIdentifier[188,192] name="own"
        value: Literal[195,196] value=7 raw="7"
      body[7]: MethodDefinition[199,247] kind="method"
        key: Identifier[199,203] name="read"
        value: FunctionExpression[203,247]
          body: BlockStatement[206,247]
            body: ReturnStatement[210,244]
              argument: BinaryExpression[217,243] operator="+"
                left: MemberExpression[217,226]
                  object: ThisExpression[217,221]
                  property: PrivateIdentifier[222,226] name="own"
                right: MemberExpression[229,243] computed
                  object: ThisExpression[229,233]
                  property: Literal[234,242] value="#field" raw="\"#field\""
  body[1]: VariableDeclaration[250,266] kind="var"
    declarations: VariableDeclarator[254,265]
      id: Identifier[254,255] name="a"
      init: NewExpression[258,265]
        callee: Identifier[262,263] name="A"
  body[2]: ExpressionStatement[267,385]
    expression: CallExpression[267,384]
      callee: MemberExpression[267,278]
        object: Identifier[267,274] name="console"
        property: Identifier[275,278] name="log"
      arguments[0]: CallExpression[281,302]
        callee: MemberExpression[281,300]
          object: CallExpression[281,295]
            callee: MemberExpression[281,292]
              object: Identifier[281,287] name="Object"
              property: Identifier[288,292] name="keys"
            arguments: Identifier[293,294] name="a"
          property: Identifier[296,300] name="join"
      arguments[1]: MemberExpression[305,317] computed
        object: Identifier[305,306] name="A"
        property: Literal[307,316] value="#static" raw="\"#static\""
      arguments[2]: CallExpression[320,334]
        callee: MemberExpression[320,332] computed
          object: Identifier[320,321] name="a"
          property: Literal[322,331] value="#method" raw="\"#method\""
      arguments[3]: MemberExpression[337,349] computed
        object: Identifier[337,338] name="a"
        property: Literal[339,348] value="#getter" raw="\"#getter\""
      arguments[4]: CallExpression[352,371]
        callee: MemberExpression[352,369] computed
          object: Identifier[352,353] name="A"
          property: Literal[354,368] value="#constructor" raw="\"#constructor\""
      arguments[5]: CallExpression[374,382]
        callee: MemberExpression[374,380]
          object: Identifier[374,375] name="a"
          property: Identifier[376,380] name="read"
```

## prints {"mode":"beautify"}: code

```
class A {
  ["#field"]=1;
  static ["#static"]=2;
  ["#method"]() {
    return 3;
  }
  get ["#getter"]() {
    return 4;
  }
  ["#constructor"]=5;
  static ["#constructor"]() {
    return 6;
  }
  #own=7;
  read() {
    return this.#own + this["#field"];
  }
}
var a = new A();
console.log(
  Object.keys(a).join(),
  A["#static"],
  a["#method"](),
  a["#getter"],
  A["#constructor"](),
  a.read()
);
```

## prints {"mode":"minify"}: code

```
class A{["#field"]=1;static["#static"]=2;["#method"](){return 3}get["#getter"](){return 4}["#constructor"]=5;static["#constructor"](){return 6}#own=7;read(){return this.#own+this["#field"]}}var a=new A;console.log(Object.keys(a).join(),A["#static"],a["#method"](),a["#getter"],A["#constructor"](),a.read());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class A{"#field"=1;static"#static"=2;"#method"(){return 3}get"#getter"(){return 4}["#constructor"]=5;static["#constructor"](){return 6}#own=7;read(){return this.#own+this["#field"]}}var a=new A;console.log(Object.keys(a).join(),A["#static"],a["#method"](),a["#getter"],A["#constructor"](),a.read());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
class A{"#field"=1;static"#static"=2;"#method"(){return 3}get"#getter"(){return 4}[`#constructor`]=5;static[`#constructor`](){return 6}#own=7;read(){return this.#own+this[`#field`]}}var a=new A;console.log(Object.keys(a).join(),A[`#static`],a[`#method`](),a[`#getter`],A[`#constructor`](),a.read());
```

## prints {"mode":"copy"}: code

```
class A {
	["#field"] = 1;
	static ["#static"] = 2;
	["#method"]() {
		return 3;
	}
	get ["#getter"]() {
		return 4;
	}
	["#constructor"] = 5;
	static ["#constructor"]() {
		return 6;
	}
	#own = 7;
	read() {
		return this.#own + this["#field"];
	}
}
var a = new A();
console.log(
	Object.keys(a).join(),
	A["#static"],
	a["#method"](),
	a["#getter"],
	A["#constructor"](),
	a.read()
);

```
