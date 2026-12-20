## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] name[32,36] )[36,37] {[38,39] name[41,44] .[44,45] name[45,49] ([49,50] name[50,54] )[54,55] ;[55,56] return[58,64] name[65,69] ;[69,70] }[71,72] function[73,81] name[82,88] ([88,89] )[89,90] {[91,92] class[94,99] name[100,107] {[108,109] [[112,113] name[113,119] ([119,120] string[120,125|121,124]="key" )[125,126] ][126,127] ([127,128] )[128,129] {[130,131] }[131,132] name[135,141] name[142,147] =[148,149] name[150,156] ([156,157] string[157,164|158,163]="value" )[164,165] ;[165,166] name[169,175] {[176,177] name[181,187] ([187,188] string[188,195|189,194]="first" )[195,196] ;[196,197] name[201,207] ([207,208] string[208,216|209,215]="second" )[216,217] ;[217,218] }[221,222] name[225,231] {[232,233] name[237,240] .[240,241] name[241,247] </>/<=/>=[248,249] num[250,251] &&[252,254] name[255,261] ([261,262] string[262,271|263,270]="guarded" )[271,272] ;[272,273] }[276,277] }[279,280] class[282,287] name[288,293] {[294,295] name[298,304] {[305,306] name[310,315] .[315,316] name[316,320] =[321,322] name[323,329] ([329,330] string[330,337|331,336]="named" )[337,338] ;[338,339] }[342,343] }[345,346] class[348,353] name[354,357] {[358,359] name[362,368] {[369,370] name[374,380] ([380,381] this[381,385] .[385,386] name[386,390] )[390,391] ;[391,392] }[395,396] }[398,399] return[401,407] name[408,413] ;[413,414] }[415,416] name[417,424] .[424,425] name[425,428] ([428,429] typeof[429,435] name[436,442] ([442,443] )[443,444] .[444,445] name[445,449] ,[449,450] name[451,454] .[454,455] name[455,459] ([459,460] string[460,463|461,462]="," )[463,464] )[464,465] ;[465,466] end=467
```

## parses: tree

```
Program[0,467] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,72]
    id: Identifier[25,31] name="effect"
    params: Identifier[32,36] name="name"
    body: BlockStatement[38,72]
      body[0]: ExpressionStatement[41,56]
        expression: CallExpression[41,55]
          callee: MemberExpression[41,49]
            object: Identifier[41,44] name="log"
            property: Identifier[45,49] name="push"
          arguments: Identifier[50,54] name="name"
      body[1]: ReturnStatement[58,70]
        argument: Identifier[65,69] name="name"
  body[2]: FunctionDeclaration[73,416]
    id: Identifier[82,88] name="define"
    body: BlockStatement[91,416]
      body[0]: ClassDeclaration[94,280]
        id: Identifier[100,107] name="Ordered"
        body: ClassBody[108,280]
          body[0]: MethodDefinition[112,132] computed kind="method"
            key: CallExpression[113,126]
              callee: Identifier[113,119] name="effect"
              arguments: Literal[120,125] value="key" raw="\"key\""
            value: FunctionExpression[127,132]
              body: BlockStatement[130,132]
          body[1]: PropertyDefinition[135,166] static
            key: Identifier[142,147] name="value"
            value: CallExpression[150,165]
              callee: Identifier[150,156] name="effect"
              arguments: Literal[157,164] value="value" raw="\"value\""
          body[2]: StaticBlock[169,222]
            body[0]: ExpressionStatement[181,197]
              expression: CallExpression[181,196]
                callee: Identifier[181,187] name="effect"
                arguments: Literal[188,195] value="first" raw="\"first\""
            body[1]: ExpressionStatement[201,218]
              expression: CallExpression[201,217]
                callee: Identifier[201,207] name="effect"
                arguments: Literal[208,216] value="second" raw="\"second\""
          body[3]: StaticBlock[225,277]
            body: ExpressionStatement[237,273]
              expression: LogicalExpression[237,272] operator="&&"
                left: BinaryExpression[237,251] operator=">"
                  left: MemberExpression[237,247]
                    object: Identifier[237,240] name="log"
                    property: Identifier[241,247] name="length"
                  right: Literal[250,251] value=0 raw="0"
                right: CallExpression[255,272]
                  callee: Identifier[255,261] name="effect"
                  arguments: Literal[262,271] value="guarded" raw="\"guarded\""
      body[1]: ClassDeclaration[282,346]
        id: Identifier[288,293] name="Named"
        body: ClassBody[294,346]
          body: StaticBlock[298,343]
            body: ExpressionStatement[310,339]
              expression: AssignmentExpression[310,338] operator="="
                left: MemberExpression[310,320]
                  object: Identifier[310,315] name="Named"
                  property: Identifier[316,320] name="made"
                right: CallExpression[323,338]
                  callee: Identifier[323,329] name="effect"
                  arguments: Literal[330,337] value="named" raw="\"named\""
      body[2]: ClassDeclaration[348,399]
        id: Identifier[354,357] name="Own"
        body: ClassBody[358,399]
          body: StaticBlock[362,396]
            body: ExpressionStatement[374,392]
              expression: CallExpression[374,391]
                callee: Identifier[374,380] name="effect"
                arguments: MemberExpression[381,390]
                  object: ThisExpression[381,385]
                  property: Identifier[386,390] name="name"
      body[3]: ReturnStatement[401,414]
        argument: Identifier[408,413] name="Named"
  body[3]: ExpressionStatement[417,466]
    expression: CallExpression[417,465]
      callee: MemberExpression[417,428]
        object: Identifier[417,424] name="console"
        property: Identifier[425,428] name="log"
      arguments[0]: UnaryExpression[429,449] prefix operator="typeof"
        argument: MemberExpression[436,449]
          object: CallExpression[436,444]
            callee: Identifier[436,442] name="define"
          property: Identifier[445,449] name="made"
      arguments[1]: CallExpression[451,464]
        callee: MemberExpression[451,459]
          object: Identifier[451,454] name="log"
          property: Identifier[455,459] name="join"
        arguments: Literal[460,463] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const log = [];
function effect(name) {
  log.push(name);
  return name;
}
function define() {
  class Ordered {
    [effect("key")]() {}
    static value=effect("value");
    static {
      effect("first");
      effect("second");
    }
    static {
      log.length > 0 && effect("guarded");
    }
  }
  class Named {
    static {
      Named.made = effect("named");
    }
  }
  class Own {
    static {
      effect(this.name);
    }
  }
  return Named;
}
console.log(typeof define().made, log.join(","));
```

## prints {"mode":"minify"}: code

```
const log=[];function effect(name){log.push(name);return name}function define(){class Ordered{[effect("key")](){}static value=effect("value");static{effect("first");effect("second")}static{log.length>0&&effect("guarded")}}class Named{static{Named.made=effect("named")}}class Own{static{effect(this.name)}}return Named}console.log(typeof define().made,log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[];function effect(name){return log.push(name),name}function define(){class Ordered{[effect("key")](){}static value=effect("value");static{effect("first"),effect("second")}static{log.length>0&&effect("guarded")}}class Named{static{Named.made=effect("named")}}class Own{static{effect(this.name)}}return Named}console.log(typeof define().made,log.join(","));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
const log=[];function effect(name){return log.push(name),name}function define(){class Ordered{[effect(`key`)](){}static value=effect(`value`);static{effect(`first`),effect(`second`)}static{log.length>0&&effect(`guarded`)}}class Named{static{Named.made=effect(`named`)}}class Own{static{effect(this.name)}}return Named}console.log(typeof define().made,log.join(`,`));
```

## prints {"mode":"copy"}: code

```
const log = [];
function effect(name) {
	log.push(name);
	return name;
}
function define() {
	class Ordered {
		[effect("key")]() {}
		static value = effect("value");
		static {
			effect("first");
			effect("second");
		}
		static {
			log.length > 0 && effect("guarded");
		}
	}
	class Named {
		static {
			Named.made = effect("named");
		}
	}
	class Own {
		static {
			effect(this.name);
		}
	}
	return Named;
}
console.log(typeof define().made, log.join(","));

```
