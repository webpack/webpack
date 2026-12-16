## tokenizes: tokens

```
class[0,5] name[6,13] {[14,15] privateId[17,23|18,23]="count" =[24,25] num[26,27] ;[27,28] name[30,33] name[34,39] ([39,40] )[40,41] {[42,43] return[46,52] this[53,57] .[57,58] privateId[58,64|59,64]="count" ;[64,65] }[67,68] }[69,70] class[71,76] name[77,82] {[83,84] }[84,85] name[86,93] .[93,94] name[94,97] ([97,98] new[98,101] name[102,109] ([109,110] )[110,111] .[111,112] name[112,117] ,[117,118] typeof[119,125] new[126,129] name[130,135] ([135,136] )[136,137] )[137,138] ;[138,139] class[140,145] name[146,151] {[152,153] name[155,160] ([160,161] )[161,162] {[163,164] return[167,173] num[174,175] ;[175,176] }[178,179] }[180,181] name[182,189] .[189,190] name[190,193] ([193,194] new[194,197] name[198,203] ([203,204] )[204,205] .[205,206] name[206,211] ([211,212] )[212,213] ,[213,214] new[215,218] name[219,224] ([224,225] )[225,226] .[226,227] name[227,232] ([232,233] )[233,234] )[234,235] ;[235,236] class[237,242] name[243,249] {[250,251] name[253,259] name[260,264] =[265,266] name[267,274] .[274,275] name[275,278] ([278,279] string[279,285|280,284]="made" )[285,286] ;[286,287] }[288,289] name[290,297] .[297,298] name[298,301] ([301,302] string[302,309|303,308]="after" )[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] new[324,327] name[328,334] ([334,335] )[335,336] instanceof[337,347] name[348,354] )[354,355] ;[355,356] class[357,362] name[363,369] {[370,371] }[371,372] for[373,376] ([377,378] var[378,381] name[382,383] =[384,385] num[386,387] ;[387,388] name[389,390] </>/<=/>=[391,392] num[393,394] ;[394,395] name[396,397] ++/--[397,399] )[399,400] name[401,408] .[408,409] name[409,412] ([412,413] new[413,416] name[417,423] ([423,424] )[424,425] instanceof[426,436] name[437,443] )[443,444] ;[444,445] function[446,454] name[455,459] ([459,460] )[460,461] {[462,463] class[465,470] name[471,476] {[477,478] name[481,486] ([486,487] )[487,488] {[489,490] return[494,500] num[501,502] ;[502,503] }[506,507] }[509,510] return[512,518] new[519,522] name[523,528] ([528,529] )[529,530] .[530,531] name[531,536] ([536,537] )[537,538] ;[538,539] }[540,541] name[542,549] .[549,550] name[550,553] ([553,554] name[554,558] ([558,559] )[559,560] )[560,561] ;[561,562] class[563,568] name[569,576] {[577,578] }[578,579] name[580,587] .[587,588] name[588,596] =[597,598] num[599,601] ;[601,602] name[603,610] .[610,611] name[611,614] ([614,615] string[615,624|616,623]="written" )[624,625] ;[625,626] end=627
```

## parses: tree

```
Program[0,627] sourceType="module"
  body[0]: ClassDeclaration[0,70]
    id: Identifier[6,13] name="Counter"
    body: ClassBody[14,70]
      body[0]: PropertyDefinition[17,28]
        key: PrivateIdentifier[17,23] name="count"
        value: Literal[26,27] value=1 raw="1"
      body[1]: MethodDefinition[30,68] kind="get"
        key: Identifier[34,39] name="count"
        value: FunctionExpression[39,68]
          body: BlockStatement[42,68]
            body: ReturnStatement[46,65]
              argument: MemberExpression[53,64]
                object: ThisExpression[53,57]
                property: PrivateIdentifier[58,64] name="count"
  body[1]: ClassDeclaration[71,85]
    id: Identifier[77,82] name="Empty"
    body: ClassBody[83,85]
  body[2]: ExpressionStatement[86,139]
    expression: CallExpression[86,138]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments[0]: MemberExpression[98,117]
        object: NewExpression[98,111]
          callee: Identifier[102,109] name="Counter"
        property: Identifier[112,117] name="count"
      arguments[1]: UnaryExpression[119,137] prefix operator="typeof"
        argument: NewExpression[126,137]
          callee: Identifier[130,135] name="Empty"
  body[3]: ClassDeclaration[140,181]
    id: Identifier[146,151] name="Twice"
    body: ClassBody[152,181]
      body: MethodDefinition[155,179] kind="method"
        key: Identifier[155,160] name="value"
        value: FunctionExpression[160,179]
          body: BlockStatement[163,179]
            body: ReturnStatement[167,176]
              argument: Literal[174,175] value=2 raw="2"
  body[4]: ExpressionStatement[182,236]
    expression: CallExpression[182,235]
      callee: MemberExpression[182,193]
        object: Identifier[182,189] name="console"
        property: Identifier[190,193] name="log"
      arguments[0]: CallExpression[194,213]
        callee: MemberExpression[194,211]
          object: NewExpression[194,205]
            callee: Identifier[198,203] name="Twice"
          property: Identifier[206,211] name="value"
      arguments[1]: CallExpression[215,234]
        callee: MemberExpression[215,232]
          object: NewExpression[215,226]
            callee: Identifier[219,224] name="Twice"
          property: Identifier[227,232] name="value"
  body[5]: ClassDeclaration[237,289]
    id: Identifier[243,249] name="Static"
    body: ClassBody[250,289]
      body: PropertyDefinition[253,287] static
        key: Identifier[260,264] name="made"
        value: CallExpression[267,286]
          callee: MemberExpression[267,278]
            object: Identifier[267,274] name="console"
            property: Identifier[275,278] name="log"
          arguments: Literal[279,285] value="made" raw="\"made\""
  body[6]: ExpressionStatement[290,311]
    expression: CallExpression[290,310]
      callee: MemberExpression[290,301]
        object: Identifier[290,297] name="console"
        property: Identifier[298,301] name="log"
      arguments: Literal[302,309] value="after" raw="\"after\""
  body[7]: ExpressionStatement[312,356]
    expression: CallExpression[312,355]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments: BinaryExpression[324,354] operator="instanceof"
        left: NewExpression[324,336]
          callee: Identifier[328,334] name="Static"
        right: Identifier[348,354] name="Object"
  body[8]: ClassDeclaration[357,372]
    id: Identifier[363,369] name="Looped"
    body: ClassBody[370,372]
  body[9]: ForStatement[373,445]
    init: VariableDeclaration[378,387] kind="var"
      declarations: VariableDeclarator[382,387]
        id: Identifier[382,383] name="i"
        init: Literal[386,387] value=0 raw="0"
    test: BinaryExpression[389,394] operator="<"
      left: Identifier[389,390] name="i"
      right: Literal[393,394] value=2 raw="2"
    update: UpdateExpression[396,399] operator="++"
      argument: Identifier[396,397] name="i"
    body: ExpressionStatement[401,445]
      expression: CallExpression[401,444]
        callee: MemberExpression[401,412]
          object: Identifier[401,408] name="console"
          property: Identifier[409,412] name="log"
        arguments: BinaryExpression[413,443] operator="instanceof"
          left: NewExpression[413,425]
            callee: Identifier[417,423] name="Looped"
          right: Identifier[437,443] name="Object"
  body[10]: FunctionDeclaration[446,541]
    id: Identifier[455,459] name="make"
    body: BlockStatement[462,541]
      body[0]: ClassDeclaration[465,510]
        id: Identifier[471,476] name="Inner"
        body: ClassBody[477,510]
          body: MethodDefinition[481,507] kind="method"
            key: Identifier[481,486] name="value"
            value: FunctionExpression[486,507]
              body: BlockStatement[489,507]
                body: ReturnStatement[494,503]
                  argument: Literal[501,502] value=3 raw="3"
      body[1]: ReturnStatement[512,539]
        argument: CallExpression[519,538]
          callee: MemberExpression[519,536]
            object: NewExpression[519,530]
              callee: Identifier[523,528] name="Inner"
            property: Identifier[531,536] name="value"
  body[11]: ExpressionStatement[542,562]
    expression: CallExpression[542,561]
      callee: MemberExpression[542,553]
        object: Identifier[542,549] name="console"
        property: Identifier[550,553] name="log"
      arguments: CallExpression[554,560]
        callee: Identifier[554,558] name="make"
  body[12]: ClassDeclaration[563,579]
    id: Identifier[569,576] name="Written"
    body: ClassBody[577,579]
  body[13]: ExpressionStatement[580,602]
    expression: AssignmentExpression[580,601] operator="="
      left: MemberExpression[580,596]
        object: Identifier[580,587] name="Written"
        property: Identifier[588,596] name="property"
      right: Literal[599,601] value=42 raw="42"
  body[14]: ExpressionStatement[603,626]
    expression: CallExpression[603,625]
      callee: MemberExpression[603,614]
        object: Identifier[603,610] name="console"
        property: Identifier[611,614] name="log"
      arguments: Literal[615,624] value="written" raw="\"written\""
```

## prints {"mode":"beautify"}: code

```
class Counter {
  #count=1;
  get count() {
    return this.#count;
  }
}
class Empty {}
console.log((new Counter()).count, typeof new Empty());
class Twice {
  value() {
    return 2;
  }
}
console.log((new Twice()).value(), (new Twice()).value());
class Static {
  static made=console.log("made");
}
console.log("after");
console.log(new Static() instanceof Object);
class Looped {}
for (var i = 0; i < 2; i++) console.log(new Looped() instanceof Object);
function make() {
  class Inner {
    value() {
      return 3;
    }
  }
  return (new Inner()).value();
}
console.log(make());
class Written {}
Written.property = 42;
console.log("written");
```

## prints {"mode":"minify"}: code

```
class Counter{#count=1;get count(){return this.#count}}class Empty{}console.log((new Counter).count,typeof new Empty);class Twice{value(){return 2}}console.log((new Twice).value(),(new Twice).value());class Static{static made=console.log("made")}console.log("after");console.log(new Static instanceof Object);class Looped{}for(var i=0;i<2;i++)console.log(new Looped instanceof Object);function make(){class Inner{value(){return 3}}return(new Inner).value()}console.log(make());class Written{}Written.property=42;console.log("written");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log((new class{#count=1;get count(){return this.#count}}).count,typeof new class{});class Twice{value(){return 2}}console.log((new Twice).value(),(new Twice).value());class Static{static made=console.log("made")}console.log("after"),console.log(new Static instanceof Object);class Looped{}for(var i=0;i<2;i++)console.log(new Looped instanceof Object);console.log((new class{value(){return 3}}).value()),console.log("written");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
class Counter{#count=1;get count(){return this.#count}}class Empty{}console.log((new Counter).count,typeof new Empty);class Twice{value(){return 2}}console.log((new Twice).value(),(new Twice).value());class Static{static made=console.log("made")}console.log("after"),console.log(new Static instanceof Object);class Looped{}for(var i=0;i<2;i++)console.log(new Looped instanceof Object);function make(){return(new class{value(){return 3}}).value()}console.log(make());class Written{}Written.property=42,console.log("written");
```

## prints {"mode":"copy"}: code

```
class Counter {
	#count = 1;
	get count() {
		return this.#count;
	}
}
class Empty {}
console.log(new Counter().count, typeof new Empty());
class Twice {
	value() {
		return 2;
	}
}
console.log(new Twice().value(), new Twice().value());
class Static {
	static made = console.log("made");
}
console.log("after");
console.log(new Static() instanceof Object);
class Looped {}
for (var i = 0; i < 2; i++) console.log(new Looped() instanceof Object);
function make() {
	class Inner {
		value() {
			return 3;
		}
	}
	return new Inner().value();
}
console.log(make());
class Written {}
Written.property = 42;
console.log("written");

```
