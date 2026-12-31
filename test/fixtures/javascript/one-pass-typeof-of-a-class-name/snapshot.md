## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] [[14,15] ][15,16] ;[16,17] function[18,26] name[27,32] ([32,33] )[33,34] {[35,36] class[38,43] name[44,49] {[50,51] }[51,52] return[54,60] typeof[61,67] name[68,73] ;[73,74] }[75,76] function[77,85] name[86,95] ([95,96] )[96,97] {[98,99] class[101,106] name[107,113] {[114,115] name[118,124] name[125,128] =[129,130] name[131,138] .[138,139] name[139,143] ([143,144] string[144,152|145,151]="static" )[152,153] ;[153,154] }[156,157] return[159,165] typeof[166,172] name[173,179] ;[179,180] }[181,182] function[183,191] name[192,203] ([203,204] )[204,205] {[206,207] class[209,214] name[215,219] {[220,221] }[221,222] return[224,230] [[231,232] typeof[232,238] name[239,243] ,[243,244] new[245,248] name[249,253] ([253,254] )[254,255] instanceof[256,266] name[267,271] ][271,272] ;[272,273] }[274,275] function[276,284] name[285,295] ([295,296] )[296,297] {[298,299] class[301,306] name[307,312] {[313,314] }[314,315] name[317,322] =[323,324] num[325,326] ;[326,327] return[329,335] typeof[336,342] name[343,348] ;[348,349] }[350,351] function[352,360] name[361,366] ([366,367] )[367,368] {[369,370] class[372,377] name[378,382] {[383,384] name[387,393] name[394,398] =[399,400] typeof[401,407] name[408,412] ;[412,413] }[415,416] return[418,424] [[425,426] typeof[426,432] name[433,437] ,[437,438] name[439,443] .[443,444] name[444,448] ][448,449] ;[449,450] }[451,452] function[453,461] name[462,467] ([467,468] )[468,469] {[470,471] try[473,476] {[477,478] return[481,487] typeof[488,494] name[495,500] ;[500,501] }[503,504] catch[505,510] ([511,512] name[512,517] )[517,518] {[519,520] return[523,529] name[530,535] .[535,536] name[536,540] ;[540,541] }[543,544] finally[545,552] {[553,554] comment[557,599|559,599|557,559]// class[602,607] name[608,613] {[614,615] }[615,616] }[618,619] }[620,621] name[622,629] .[629,630] name[630,633] ([633,634] name[634,639] ([639,640] )[640,641] ,[641,642] name[643,652] ([652,653] )[653,654] ,[654,655] name[656,667] ([667,668] )[668,669] ,[669,670] name[671,681] ([681,682] )[682,683] ,[683,684] name[685,690] ([690,691] )[691,692] ,[692,693] name[694,699] ([699,700] )[700,701] ,[701,702] name[703,710] )[710,711] ;[711,712] end=713
```

## parses: tree

```
Program[0,713] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,11] name="effects"
      init: ArrayExpression[14,16]
  body[1]: FunctionDeclaration[18,76]
    id: Identifier[27,32] name="plain"
    body: BlockStatement[35,76]
      body[0]: ClassDeclaration[38,52]
        id: Identifier[44,49] name="Empty"
        body: ClassBody[50,52]
      body[1]: ReturnStatement[54,74]
        argument: UnaryExpression[61,73] prefix operator="typeof"
          argument: Identifier[68,73] name="Empty"
  body[2]: FunctionDeclaration[77,182]
    id: Identifier[86,95] name="effectful"
    body: BlockStatement[98,182]
      body[0]: ClassDeclaration[101,157]
        id: Identifier[107,113] name="Logged"
        body: ClassBody[114,157]
          body: PropertyDefinition[118,154] static
            key: Identifier[125,128] name="tag"
            value: CallExpression[131,153]
              callee: MemberExpression[131,143]
                object: Identifier[131,138] name="effects"
                property: Identifier[139,143] name="push"
              arguments: Literal[144,152] value="static" raw="\"static\""
      body[1]: ReturnStatement[159,180]
        argument: UnaryExpression[166,179] prefix operator="typeof"
          argument: Identifier[173,179] name="Logged"
  body[3]: FunctionDeclaration[183,275]
    id: Identifier[192,203] name="constructed"
    body: BlockStatement[206,275]
      body[0]: ClassDeclaration[209,222]
        id: Identifier[215,219] name="Made"
        body: ClassBody[220,222]
      body[1]: ReturnStatement[224,273]
        argument: ArrayExpression[231,272]
          elements[0]: UnaryExpression[232,243] prefix operator="typeof"
            argument: Identifier[239,243] name="Made"
          elements[1]: BinaryExpression[245,271] operator="instanceof"
            left: NewExpression[245,255]
              callee: Identifier[249,253] name="Made"
            right: Identifier[267,271] name="Made"
  body[4]: FunctionDeclaration[276,351]
    id: Identifier[285,295] name="reassigned"
    body: BlockStatement[298,351]
      body[0]: ClassDeclaration[301,315]
        id: Identifier[307,312] name="Moved"
        body: ClassBody[313,315]
      body[1]: ExpressionStatement[317,327]
        expression: AssignmentExpression[317,326] operator="="
          left: Identifier[317,322] name="Moved"
          right: Literal[325,326] value=1 raw="1"
      body[2]: ReturnStatement[329,349]
        argument: UnaryExpression[336,348] prefix operator="typeof"
          argument: Identifier[343,348] name="Moved"
  body[5]: FunctionDeclaration[352,452]
    id: Identifier[361,366] name="inner"
    body: BlockStatement[369,452]
      body[0]: ClassDeclaration[372,416]
        id: Identifier[378,382] name="Self"
        body: ClassBody[383,416]
          body: PropertyDefinition[387,413] static
            key: Identifier[394,398] name="kind"
            value: UnaryExpression[401,412] prefix operator="typeof"
              argument: Identifier[408,412] name="Self"
      body[1]: ReturnStatement[418,450]
        argument: ArrayExpression[425,449]
          elements[0]: UnaryExpression[426,437] prefix operator="typeof"
            argument: Identifier[433,437] name="Self"
          elements[1]: MemberExpression[439,448]
            object: Identifier[439,443] name="Self"
            property: Identifier[444,448] name="kind"
  body[6]: FunctionDeclaration[453,621]
    id: Identifier[462,467] name="early"
    body: BlockStatement[470,621]
      body: TryStatement[473,619]
        block: BlockStatement[477,504]
          body: ReturnStatement[481,501]
            argument: UnaryExpression[488,500] prefix operator="typeof"
              argument: Identifier[495,500] name="Later"
        handler: CatchClause[505,544]
          param: Identifier[512,517] name="error"
          body: BlockStatement[519,544]
            body: ReturnStatement[523,541]
              argument: MemberExpression[530,540]
                object: Identifier[530,535] name="error"
                property: Identifier[536,540] name="name"
        finalizer: BlockStatement[553,619]
          body: ClassDeclaration[602,616]
            id: Identifier[608,613] name="Later"
            body: ClassBody[614,616]
  body[7]: ExpressionStatement[622,712]
    expression: CallExpression[622,711]
      callee: MemberExpression[622,633]
        object: Identifier[622,629] name="console"
        property: Identifier[630,633] name="log"
      arguments[0]: CallExpression[634,641]
        callee: Identifier[634,639] name="plain"
      arguments[1]: CallExpression[643,654]
        callee: Identifier[643,652] name="effectful"
      arguments[2]: CallExpression[656,669]
        callee: Identifier[656,667] name="constructed"
      arguments[3]: CallExpression[671,683]
        callee: Identifier[671,681] name="reassigned"
      arguments[4]: CallExpression[685,692]
        callee: Identifier[685,690] name="inner"
      arguments[5]: CallExpression[694,701]
        callee: Identifier[694,699] name="early"
      arguments[6]: Identifier[703,710] name="effects"
```

## prints {"mode":"beautify"}: code

```
var effects = [];
function plain() {
  class Empty {}
  return typeof Empty;
}
function effectful() {
  class Logged {
    static tag=effects.push("static");
  }
  return typeof Logged;
}
function constructed() {
  class Made {}
  return [typeof Made, new Made() instanceof Made];
}
function reassigned() {
  class Moved {}
  Moved = 1;
  return typeof Moved;
}
function inner() {
  class Self {
    static kind=typeof Self;
  }
  return [typeof Self, Self.kind];
}
function early() {
  try {
    return typeof Later;
  } catch (error) {
    return error.name;
  } finally {
    class Later {}
  }
}
console.log(
  plain(),
  effectful(),
  constructed(),
  reassigned(),
  inner(),
  early(),
  effects
);
```

## prints {"mode":"minify"}: code

```
var effects=[];function plain(){class Empty{}return typeof Empty}function effectful(){class Logged{static tag=effects.push("static")}return typeof Logged}function constructed(){class Made{}return[typeof Made,new Made instanceof Made]}function reassigned(){class Moved{}Moved=1;return typeof Moved}function inner(){class Self{static kind=typeof Self}return[typeof Self,Self.kind]}function early(){try{return typeof Later}catch(error){return error.name}finally{class Later{}}}console.log(plain(),effectful(),constructed(),reassigned(),inner(),early(),effects);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var effects=[];function plain(){return"function"}function effectful(){return effects.push("static"),"function"}function constructed(){class Made{}return["function",new Made instanceof Made]}function reassigned(){class Moved{}return typeof(Moved=1)}function inner(){class Self{static kind=typeof Self}return["function",Self.kind]}function early(){try{return typeof Later}catch(error){return error.name}}console.log(plain(),effectful(),constructed(),reassigned(),inner(),early(),effects);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var effects=[];function plain(){return"function"}function effectful(){return effects.push("static"),"function"}function constructed(){class e{}return[typeof e,new e instanceof e]}function reassigned(){class e{}return typeof(e=1)}function inner(){class e{static kind=typeof e}return[typeof e,e.kind]}function early(){try{return typeof Later}catch(e){return e.name}}console.log(plain(),effectful(),constructed(),reassigned(),inner(),early(),effects);
```

## prints {"mode":"copy"}: code

```
var effects = [];
function plain() {
	class Empty {}
	return typeof Empty;
}
function effectful() {
	class Logged {
		static tag = effects.push("static");
	}
	return typeof Logged;
}
function constructed() {
	class Made {}
	return [typeof Made, new Made() instanceof Made];
}
function reassigned() {
	class Moved {}
	Moved = 1;
	return typeof Moved;
}
function inner() {
	class Self {
		static kind = typeof Self;
	}
	return [typeof Self, Self.kind];
}
function early() {
	try {
		return typeof Later;
	} catch (error) {
		return error.name;
	} finally {
		// eslint-disable-next-line no-unused-vars
		class Later {}
	}
}
console.log(plain(), effectful(), constructed(), reassigned(), inner(), early(), effects);

```
