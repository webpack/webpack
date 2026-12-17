## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] class[14,19] name[20,24] {[25,26] name[28,33] =[34,35] name[36,45] ;[45,46] name[48,54] =[55,56] void[57,61] num[62,63] ;[63,64] name[66,72] name[73,79] =[80,81] void[82,86] num[87,88] ;[88,89] privateId[91,98|92,98]="hidden" =[99,100] name[101,110] ;[110,111] name[113,116] =[117,118] void[119,123] num[124,125] ;[125,126] [[128,129] string[129,139|130,138]="computed" ][139,140] =[141,142] void[143,147] num[148,149] ;[149,150] name[152,158] =[159,160] void[161,165] name[166,169] .[169,170] name[170,174] ([174,175] string[175,183|176,182]="effect" )[183,184] ;[184,185] name[187,191] ([191,192] )[192,193] {[194,195] return[198,204] this[205,209] .[209,210] privateId[210,217|211,217]="hidden" ;[217,218] }[220,221] }[222,223] function[224,232] name[233,241] ([241,242] name[242,251] )[251,252] {[253,254] return[256,262] class[263,268] {[269,270] name[273,278] =[279,280] name[281,290] ;[290,291] }[293,294] ;[294,295] }[296,297] var[298,301] name[302,306] =[307,308] new[309,312] name[313,317] ([317,318] )[318,319] ;[319,320] var[321,324] name[325,333] =[334,335] name[336,344] ([344,345] num[345,346] )[346,347] ;[347,348] name[349,356] .[356,357] name[357,360] ([360,361] name[363,369] .[369,370] name[370,374] ([374,375] name[375,379] )[379,380] ,[380,381] string[383,390|384,389]="plain" in[391,393] name[394,398] ,[398,399] name[401,405] .[405,406] name[406,412] ,[412,413] name[415,421] .[421,422] name[422,431] .[431,432] name[432,446] .[446,447] name[447,451] ([451,452] name[452,456] ,[456,457] string[458,466|459,465]="shared" )[466,467] ,[467,468] name[470,474] .[474,475] name[475,479] ([479,480] )[480,481] ,[481,482] name[484,488] .[488,489] name[489,492] ,[492,493] name[495,499] .[499,500] name[500,508] ,[508,509] new[511,514] name[515,523] ([523,524] )[524,525] .[525,526] name[526,531] ,[531,532] name[534,537] )[538,539] ;[539,540] end=541
```

## parses: tree

```
Program[0,541] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ClassDeclaration[14,223]
    id: Identifier[20,24] name="Base"
    body: ClassBody[25,223]
      body[0]: PropertyDefinition[28,46]
        key: Identifier[28,33] name="plain"
        value: Identifier[36,45] name="undefined"
      body[1]: PropertyDefinition[48,64]
        key: Identifier[48,54] name="voided"
        value: UnaryExpression[57,63] prefix operator="void"
          argument: Literal[62,63] value=0 raw="0"
      body[2]: PropertyDefinition[66,89] static
        key: Identifier[73,79] name="shared"
        value: UnaryExpression[82,88] prefix operator="void"
          argument: Literal[87,88] value=0 raw="0"
      body[3]: PropertyDefinition[91,111]
        key: PrivateIdentifier[91,98] name="hidden"
        value: Identifier[101,110] name="undefined"
      body[4]: PropertyDefinition[113,126]
        key: Identifier[113,116] name="get"
        value: UnaryExpression[119,125] prefix operator="void"
          argument: Literal[124,125] value=0 raw="0"
      body[5]: PropertyDefinition[128,150] computed
        key: Literal[129,139] value="computed" raw="\"computed\""
        value: UnaryExpression[143,149] prefix operator="void"
          argument: Literal[148,149] value=0 raw="0"
      body[6]: PropertyDefinition[152,185]
        key: Identifier[152,158] name="effect"
        value: UnaryExpression[161,184] prefix operator="void"
          argument: CallExpression[166,184]
            callee: MemberExpression[166,174]
              object: Identifier[166,169] name="log"
              property: Identifier[170,174] name="push"
            arguments: Literal[175,183] value="effect" raw="\"effect\""
      body[7]: MethodDefinition[187,221] kind="method"
        key: Identifier[187,191] name="read"
        value: FunctionExpression[191,221]
          body: BlockStatement[194,221]
            body: ReturnStatement[198,218]
              argument: MemberExpression[205,217]
                object: ThisExpression[205,209]
                property: PrivateIdentifier[210,217] name="hidden"
  body[2]: FunctionDeclaration[224,297]
    id: Identifier[233,241] name="shadowed"
    params: Identifier[242,251] name="undefined"
    body: BlockStatement[253,297]
      body: ReturnStatement[256,295]
        argument: ClassExpression[263,294]
          body: ClassBody[269,294]
            body: PropertyDefinition[273,291]
              key: Identifier[273,278] name="value"
              value: Identifier[281,290] name="undefined"
  body[3]: VariableDeclaration[298,320] kind="var"
    declarations: VariableDeclarator[302,319]
      id: Identifier[302,306] name="made"
      init: NewExpression[309,319]
        callee: Identifier[313,317] name="Base"
  body[4]: VariableDeclaration[321,348] kind="var"
    declarations: VariableDeclarator[325,347]
      id: Identifier[325,333] name="Shadowed"
      init: CallExpression[336,347]
        callee: Identifier[336,344] name="shadowed"
        arguments: Literal[345,346] value=5 raw="5"
  body[5]: ExpressionStatement[349,540]
    expression: CallExpression[349,539]
      callee: MemberExpression[349,360]
        object: Identifier[349,356] name="console"
        property: Identifier[357,360] name="log"
      arguments[0]: CallExpression[363,380]
        callee: MemberExpression[363,374]
          object: Identifier[363,369] name="Object"
          property: Identifier[370,374] name="keys"
        arguments: Identifier[375,379] name="made"
      arguments[1]: BinaryExpression[383,398] operator="in"
        left: Literal[383,390] value="plain" raw="\"plain\""
        right: Identifier[394,398] name="made"
      arguments[2]: MemberExpression[401,412]
        object: Identifier[401,405] name="made"
        property: Identifier[406,412] name="voided"
      arguments[3]: CallExpression[415,467]
        callee: MemberExpression[415,451]
          object: MemberExpression[415,446]
            object: MemberExpression[415,431]
              object: Identifier[415,421] name="Object"
              property: Identifier[422,431] name="prototype"
            property: Identifier[432,446] name="hasOwnProperty"
          property: Identifier[447,451] name="call"
        arguments[0]: Identifier[452,456] name="Base"
        arguments[1]: Literal[458,466] value="shared" raw="\"shared\""
      arguments[4]: CallExpression[470,481]
        callee: MemberExpression[470,479]
          object: Identifier[470,474] name="made"
          property: Identifier[475,479] name="read"
      arguments[5]: MemberExpression[484,492]
        object: Identifier[484,488] name="made"
        property: Identifier[489,492] name="get"
      arguments[6]: MemberExpression[495,508]
        object: Identifier[495,499] name="made"
        property: Identifier[500,508] name="computed"
      arguments[7]: MemberExpression[511,531]
        object: NewExpression[511,525]
          callee: Identifier[515,523] name="Shadowed"
        property: Identifier[526,531] name="value"
      arguments[8]: Identifier[534,537] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
class Base {
  plain=undefined;
  voided=void 0;
  static shared=void 0;
  #hidden=undefined;
  get=void 0;
  ["computed"]=void 0;
  effect=void log.push("effect");
  read() {
    return this.#hidden;
  }
}
function shadowed(undefined) {
  return class {
    value=undefined;
  };
}
var made = new Base();
var Shadowed = shadowed(5);
console.log(
  Object.keys(made),
  "plain" in made,
  made.voided,
  Object.prototype.hasOwnProperty.call(Base, "shared"),
  made.read(),
  made.get,
  made.computed,
  (new Shadowed()).value,
  log
);
```

## prints {"mode":"minify"}: code

```
var log=[];class Base{plain=undefined;voided=void 0;static shared=void 0;#hidden=undefined;get=void 0;["computed"]=void 0;effect=void log.push("effect");read(){return this.#hidden}}function shadowed(undefined){return class{value=undefined}}var made=new Base;var Shadowed=shadowed(5);console.log(Object.keys(made),"plain"in made,made.voided,Object.prototype.hasOwnProperty.call(Base,"shared"),made.read(),made.get,made.computed,(new Shadowed).value,log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];class Base{plain;voided;static shared;#hidden;get;computed;effect=void log.push("effect");read(){return this.#hidden}}function shadowed(undefined){return class{value=undefined}}var made=new Base,Shadowed=shadowed(5);console.log(Object.keys(made),"plain"in made,made.voided,Object.prototype.hasOwnProperty.call(Base,"shared"),made.read(),made.get,made.computed,(new Shadowed).value,log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];class Base{plain;voided;static shared;#e;get;computed;effect=void log.push("effect");read(){return this.#e}}function shadowed(e){return class{value=e}}var made=new Base,Shadowed=shadowed(5);console.log(Object.keys(made),"plain"in made,made.voided,Object.prototype.hasOwnProperty.call(Base,"shared"),made.read(),made.get,made.computed,(new Shadowed).value,log);
```

## prints {"mode":"copy"}: code

```
var log = [];
class Base {
	plain = undefined;
	voided = void 0;
	static shared = void 0;
	#hidden = undefined;
	get = void 0;
	["computed"] = void 0;
	effect = void log.push("effect");
	read() {
		return this.#hidden;
	}
}
function shadowed(undefined) {
	return class {
		value = undefined;
	};
}
var made = new Base();
var Shadowed = shadowed(5);
console.log(
	Object.keys(made),
	"plain" in made,
	made.voided,
	Object.prototype.hasOwnProperty.call(Base, "shared"),
	made.read(),
	made.get,
	made.computed,
	new Shadowed().value,
	log
);

```
