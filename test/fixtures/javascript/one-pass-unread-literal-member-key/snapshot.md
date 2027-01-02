## tokenizes: tokens

```
comment[0,70|2,70|0,2]// function[71,79] name[80,83] ([83,84] name[84,89] )[89,90] {[91,92] name[94,101] .[101,102] name[102,105] ([105,106] name[106,111] )[111,112] ;[112,113] return[115,121] string[122,125|123,124]="a" ;[125,126] }[127,128] ([129,130] {[130,131] name[132,133] :[133,134] num[135,136] ,[136,137] name[138,139] :[139,140] num[141,142] }[143,144] )[144,145] [[145,146] name[146,149] ([149,150] string[150,158|151,157]="object" )[158,159] ][159,160] ;[160,161] [[162,163] num[163,164] ,[164,165] num[166,167] ][167,168] [[168,169] name[169,172] ([172,173] string[173,180|174,179]="array" )[180,181] ][181,182] ;[182,183] comment[184,237|186,237|184,186]// ([238,239] {[239,240] name[242,245] name[246,247] ([247,248] )[248,249] {[250,251] name[254,261] .[261,262] name[262,265] ([265,266] string[266,274|267,273]="getter" )[274,275] ;[275,276] return[279,285] num[286,287] ;[287,288] }[290,291] }[292,293] )[293,294] [[294,295] name[295,298] ([298,299] string[299,307|300,306]="getter" )[307,308] ][308,309] ;[309,310] ([311,312] {[312,313] name[314,315] :[315,316] name[317,320] ([320,321] string[321,328|322,327]="value" )[328,329] }[330,331] )[331,332] [[332,333] name[333,336] ([336,337] string[337,345|338,344]="valued" )[345,346] ][346,347] ;[347,348] comment[349,412|351,412|349,351]// try[413,416] {[417,418] ([420,421] {[421,422] name[425,434] :[434,435] {[436,437] name[441,444] name[445,446] ([446,447] )[447,448] {[449,450] throw[455,460] new[461,464] name[465,470] ([470,471] string[471,482|472,481]="inherited" )[482,483] ;[483,484] }[488,489] }[492,493] }[495,496] )[496,497] [[497,498] name[498,501] ([501,502] string[502,513|503,512]="inherited" )[513,514] ][514,515] ;[515,516] }[517,518] catch[519,524] ([525,526] name[526,531] )[531,532] {[533,534] name[536,543] .[543,544] name[544,547] ([547,548] name[548,553] .[553,554] name[554,561] )[561,562] ;[562,563] }[564,565] ([566,567] {[567,568] name[569,578] :[578,579] null[580,584] ,[584,585] name[586,587] :[587,588] num[589,590] }[591,592] )[592,593] [[593,594] name[594,597] ([597,598] string[598,614|599,613]="null prototype" )[614,615] ][615,616] ;[616,617] var[618,621] name[622,626] =[627,628] {[629,630] name[631,632] :[632,633] num[634,635] }[636,637] [[637,638] name[638,641] ([641,642] string[642,648|643,647]="read" )[648,649] ][649,650] ;[650,651] name[652,659] .[659,660] name[660,663] ([663,664] name[664,668] )[668,669] ;[669,670] end=671
```

## parses: tree

```
Program[0,671] sourceType="module"
  body[0]: FunctionDeclaration[71,128]
    id: Identifier[80,83] name="key"
    params: Identifier[84,89] name="label"
    body: BlockStatement[91,128]
      body[0]: ExpressionStatement[94,113]
        expression: CallExpression[94,112]
          callee: MemberExpression[94,105]
            object: Identifier[94,101] name="console"
            property: Identifier[102,105] name="log"
          arguments: Identifier[106,111] name="label"
      body[1]: ReturnStatement[115,126]
        argument: Literal[122,125] value="a" raw="\"a\""
  body[1]: ExpressionStatement[129,161]
    expression: MemberExpression[129,160] computed
      object: ObjectExpression[130,144]
        properties[0]: Property[132,136] kind="init"
          key: Identifier[132,133] name="a"
          value: Literal[135,136] value=1 raw="1"
        properties[1]: Property[138,142] kind="init"
          key: Identifier[138,139] name="b"
          value: Literal[141,142] value=2 raw="2"
      property: CallExpression[146,159]
        callee: Identifier[146,149] name="key"
        arguments: Literal[150,158] value="object" raw="\"object\""
  body[2]: ExpressionStatement[162,183]
    expression: MemberExpression[162,182] computed
      object: ArrayExpression[162,168]
        elements[0]: Literal[163,164] value=1 raw="1"
        elements[1]: Literal[166,167] value=2 raw="2"
      property: CallExpression[169,181]
        callee: Identifier[169,172] name="key"
        arguments: Literal[173,180] value="array" raw="\"array\""
  body[3]: ExpressionStatement[238,310]
    expression: MemberExpression[238,309] computed
      object: ObjectExpression[239,293]
        properties: Property[242,291] kind="get"
          key: Identifier[246,247] name="a"
          value: FunctionExpression[247,291]
            body: BlockStatement[250,291]
              body[0]: ExpressionStatement[254,276]
                expression: CallExpression[254,275]
                  callee: MemberExpression[254,265]
                    object: Identifier[254,261] name="console"
                    property: Identifier[262,265] name="log"
                  arguments: Literal[266,274] value="getter" raw="\"getter\""
              body[1]: ReturnStatement[279,288]
                argument: Literal[286,287] value=1 raw="1"
      property: CallExpression[295,308]
        callee: Identifier[295,298] name="key"
        arguments: Literal[299,307] value="getter" raw="\"getter\""
  body[4]: ExpressionStatement[311,348]
    expression: MemberExpression[311,347] computed
      object: ObjectExpression[312,331]
        properties: Property[314,329] kind="init"
          key: Identifier[314,315] name="a"
          value: CallExpression[317,329]
            callee: Identifier[317,320] name="key"
            arguments: Literal[321,328] value="value" raw="\"value\""
      property: CallExpression[333,346]
        callee: Identifier[333,336] name="key"
        arguments: Literal[337,345] value="valued" raw="\"valued\""
  body[5]: TryStatement[413,565]
    block: BlockStatement[417,518]
      body: ExpressionStatement[420,516]
        expression: MemberExpression[420,515] computed
          object: ObjectExpression[421,496]
            properties: Property[425,493] kind="init"
              key: Identifier[425,434] name="__proto__"
              value: ObjectExpression[436,493]
                properties: Property[441,489] kind="get"
                  key: Identifier[445,446] name="a"
                  value: FunctionExpression[446,489]
                    body: BlockStatement[449,489]
                      body: ThrowStatement[455,484]
                        argument: NewExpression[461,483]
                          callee: Identifier[465,470] name="Error"
                          arguments: Literal[471,482] value="inherited" raw="\"inherited\""
          property: CallExpression[498,514]
            callee: Identifier[498,501] name="key"
            arguments: Literal[502,513] value="inherited" raw="\"inherited\""
    handler: CatchClause[519,565]
      param: Identifier[526,531] name="error"
      body: BlockStatement[533,565]
        body: ExpressionStatement[536,563]
          expression: CallExpression[536,562]
            callee: MemberExpression[536,547]
              object: Identifier[536,543] name="console"
              property: Identifier[544,547] name="log"
            arguments: MemberExpression[548,561]
              object: Identifier[548,553] name="error"
              property: Identifier[554,561] name="message"
  body[6]: ExpressionStatement[566,617]
    expression: MemberExpression[566,616] computed
      object: ObjectExpression[567,592]
        properties[0]: Property[569,584] kind="init"
          key: Identifier[569,578] name="__proto__"
          value: Literal[580,584] raw="null"
        properties[1]: Property[586,590] kind="init"
          key: Identifier[586,587] name="b"
          value: Literal[589,590] value=1 raw="1"
      property: CallExpression[594,615]
        callee: Identifier[594,597] name="key"
        arguments: Literal[598,614] value="null prototype" raw="\"null prototype\""
  body[7]: VariableDeclaration[618,651] kind="var"
    declarations: VariableDeclarator[622,650]
      id: Identifier[622,626] name="read"
      init: MemberExpression[629,650] computed
        object: ObjectExpression[629,637]
          properties: Property[631,635] kind="init"
            key: Identifier[631,632] name="a"
            value: Literal[634,635] value=3 raw="3"
        property: CallExpression[638,649]
          callee: Identifier[638,641] name="key"
          arguments: Literal[642,648] value="read" raw="\"read\""
  body[8]: ExpressionStatement[652,670]
    expression: CallExpression[652,669]
      callee: MemberExpression[652,663]
        object: Identifier[652,659] name="console"
        property: Identifier[660,663] name="log"
      arguments: Identifier[664,668] name="read"
```

## prints {"mode":"beautify"}: code

```
function key(label) {
  console.log(label);
  return "a";
}
({ a: 1, b: 2 })[key("object")];
[1, 2][key("array")];
(
  {
    get a() {
      console.log("getter");
      return 1;
    }
  }
)[key("getter")];
({ a: key("value") })[key("valued")];
try {
  (
    {
      __proto__: {
        get a() {
          throw new Error("inherited");
        },
      }
    }
  )[key("inherited")];
} catch (error) {
  console.log(error.message);
}
({ __proto__: null, b: 1 })[key("null prototype")];
var read = { a: 3 }[key("read")];
console.log(read);
```

## prints {"mode":"minify"}: code

```
function key(label){console.log(label);return"a"}({a:1,b:2})[key("object")];[1,2][key("array")];({get a(){console.log("getter");return 1}})[key("getter")];({a:key("value")})[key("valued")];try{({__proto__:{get a(){throw new Error("inherited")}}})[key("inherited")]}catch(error){console.log(error.message)}({__proto__:null,b:1})[key("null prototype")];var read={a:3}[key("read")];console.log(read);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function key(label){return console.log(label),"a"}({a:1,b:2})[key("object")];[1,2][key("array")];({get a(){return console.log("getter"),1}})[key("getter")];({a:key("value")})[key("valued")];try{({__proto__:{get a(){throw Error("inherited")}}})[key("inherited")]}catch(error){console.log(error.message)}({__proto__:null,b:1})[key("null prototype")];var read={a:3}[key("read")];console.log(read);
```

## prints {"mode":"minify","compress":{}}: code

```
function key(e){return console.log(e),"a"}({a:1,b:2})[key("object")];[1,2][key("array")];({get a(){return console.log("getter"),1}})[key("getter")];({a:key("value")})[key("valued")];try{({__proto__:{get a(){throw Error("inherited")}}})[key("inherited")]}catch(e){console.log(e.message)}({__proto__:null,b:1})[key("null prototype")];var read={a:3}[key("read")];console.log(read);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function key(label){return console.log(label),"a"}({a:1,b:2})[key("object")];[1,2][key("array")];({get a(){return console.log("getter"),1}})[key("getter")];({a:key("value")})[key("valued")];try{({__proto__:{get a(){throw Error("inherited")}}})[key("inherited")]}catch(error){console.log(error.message)}({__proto__:null,b:1})[key("null prototype")];var read={a:3}[key("read")];console.log(read);
```

## prints {"mode":"copy"}: code

```
// A key read off a literal made there nobody reads runs only the key.
function key(label) {
	console.log(label);
	return "a";
}
({ a: 1, b: 2 })[key("object")];
[1, 2][key("array")];
// A getter, or a value running code, keeps the read.
({
	get a() {
		console.log("getter");
		return 1;
	}
})[key("getter")];
({ a: key("value") })[key("valued")];
// A prototype the literal sets may answer the key by a getter.
try {
	({
		__proto__: {
			get a() {
				throw new Error("inherited");
			}
		}
	})[key("inherited")];
} catch (error) {
	console.log(error.message);
}
({ __proto__: null, b: 1 })[key("null prototype")];
var read = { a: 3 }[key("read")];
console.log(read);

```
