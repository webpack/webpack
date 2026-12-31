## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] string[17,30|18,29]="./data.json" with[31,35] {[36,37] name[38,42] :[42,43] string[44,50|45,49]="json" }[51,52] ;[52,53] import[54,60] string[61,81|62,80]="./side-effect.json" with[82,86] {[87,88] name[89,93] :[93,94] string[95,101|96,100]="json" }[102,103] ;[103,104] export[105,111] *[112,113] name[114,118] string[119,131|120,130]="./all.json" with[132,136] {[137,138] name[139,143] :[143,144] string[145,151|146,150]="json" }[152,153] ;[153,154] export[155,161] {[162,163] name[164,168] }[169,170] name[171,175] string[176,190|177,189]="./named.json" with[191,195] {[196,197] name[198,202] :[202,203] string[204,210|205,209]="json" ,[210,211] name[212,217] :[217,218] string[219,226|220,225]="value" }[227,228] ;[228,229] switch[230,236] ([237,238] name[238,243] )[243,244] {[245,246] case[248,252] num[253,254] :[254,255] name[258,263] ([263,264] )[264,265] ;[265,266] name[269,275] ([275,276] )[276,277] ;[277,278] break[281,286] ;[286,287] case[289,293] num[294,295] :[295,296] case[298,302] num[303,304] :[304,305] {[306,307] name[310,315] ([315,316] )[316,317] ;[317,318] }[320,321] case[323,327] num[328,329] :[329,330] {[333,334] name[338,344] ([344,345] )[345,346] ;[346,347] }[350,351] break[354,359] ;[359,360] case[362,366] num[367,368] :[368,369] switch[372,378] ([379,380] name[380,385] )[385,386] {[387,388] case[392,396] num[397,398] :[398,399] name[404,409] ([409,410] {[410,411] name[412,416] :[416,417] name[418,423] ,[423,424] name[425,432] :[432,433] name[434,439] }[440,441] )[441,442] ;[442,443] }[446,447] case[449,453] num[454,455] :[455,456] default[458,465] :[465,466] name[469,473] ([473,474] )[474,475] ;[475,476] }[477,478] class[479,484] name[485,495] {[496,497] *[499,500] name[500,505] ([505,506] )[506,507] {[508,509] }[509,510] name[512,517] *[518,519] name[519,525] ([525,526] )[526,527] {[528,529] }[529,530] name[532,538] *[539,540] [[540,541] name[541,546] ][546,547] ([547,548] )[548,549] {[550,551] }[551,552] name[554,560] name[561,566] *[567,568] privateId[568,575|569,575]="fourth" ([575,576] )[576,577] {[578,579] }[579,580] *[582,583] string[583,595|584,594]="fifth name" ([595,596] )[596,597] {[598,599] }[599,600] name[602,607] name[608,613] ([613,614] )[614,615] {[616,617] }[617,618] }[619,620] ([621,622] {[622,623] *[624,625] name[625,630] ([630,631] )[631,632] {[633,634] }[634,635] ,[635,636] name[637,642] *[643,644] name[644,650] ([650,651] )[651,652] {[653,654] }[654,655] ,[655,656] *[657,658] [[658,659] name[659,664] ][664,665] ([665,666] )[666,667] {[668,669] }[669,670] }[671,672] )[672,673] ;[673,674] end=675
```

## parses: tree

```
Program[0,675] sourceType="module"
  body[0]: ImportDeclaration[0,53]
    specifiers: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="data"
    source: Literal[17,30] value="./data.json" raw="\"./data.json\""
    attributes: ImportAttribute[38,50]
      key: Identifier[38,42] name="type"
      value: Literal[44,50] value="json" raw="\"json\""
  body[1]: ImportDeclaration[54,104]
    source: Literal[61,81] value="./side-effect.json" raw="\"./side-effect.json\""
    attributes: ImportAttribute[89,101]
      key: Identifier[89,93] name="type"
      value: Literal[95,101] value="json" raw="\"json\""
  body[2]: ExportAllDeclaration[105,154]
    source: Literal[119,131] value="./all.json" raw="\"./all.json\""
    attributes: ImportAttribute[139,151]
      key: Identifier[139,143] name="type"
      value: Literal[145,151] value="json" raw="\"json\""
  body[3]: ExportNamedDeclaration[155,229]
    specifiers: ExportSpecifier[164,168]
      local: Identifier[164,168] name="name"
      exported: Identifier[164,168] name="name"
    source: Literal[176,190] value="./named.json" raw="\"./named.json\""
    attributes[0]: ImportAttribute[198,210]
      key: Identifier[198,202] name="type"
      value: Literal[204,210] value="json" raw="\"json\""
    attributes[1]: ImportAttribute[212,226]
      key: Identifier[212,217] name="other"
      value: Literal[219,226] value="value" raw="\"value\""
  body[4]: SwitchStatement[230,478]
    discriminant: Identifier[238,243] name="value"
    cases[0]: SwitchCase[248,287]
      test: Literal[253,254] value=1 raw="1"
      consequent[0]: ExpressionStatement[258,266]
        expression: CallExpression[258,265]
          callee: Identifier[258,263] name="first"
      consequent[1]: ExpressionStatement[269,278]
        expression: CallExpression[269,277]
          callee: Identifier[269,275] name="second"
      consequent[2]: BreakStatement[281,287]
    cases[1]: SwitchCase[289,296]
      test: Literal[294,295] value=2 raw="2"
    cases[2]: SwitchCase[298,321]
      test: Literal[303,304] value=3 raw="3"
      consequent: BlockStatement[306,321]
        body: ExpressionStatement[310,318]
          expression: CallExpression[310,317]
            callee: Identifier[310,315] name="third"
    cases[3]: SwitchCase[323,360]
      test: Literal[328,329] value=4 raw="4"
      consequent[0]: BlockStatement[333,351]
        body: ExpressionStatement[338,347]
          expression: CallExpression[338,346]
            callee: Identifier[338,344] name="fourth"
      consequent[1]: BreakStatement[354,360]
    cases[4]: SwitchCase[362,447]
      test: Literal[367,368] value=5 raw="5"
      consequent: SwitchStatement[372,447]
        discriminant: Identifier[380,385] name="other"
        cases: SwitchCase[392,443]
          test: Literal[397,398] value=6 raw="6"
          consequent: ExpressionStatement[404,443]
            expression: CallExpression[404,442]
              callee: Identifier[404,409] name="inner"
              arguments: ObjectExpression[410,441]
                properties[0]: Property[412,423] kind="init"
                  key: Identifier[412,416] name="name"
                  value: Identifier[418,423] name="value"
                properties[1]: Property[425,439] kind="init"
                  key: Identifier[425,432] name="another"
                  value: Identifier[434,439] name="other"
    cases[5]: SwitchCase[449,456]
      test: Literal[454,455] value=7 raw="7"
    cases[6]: SwitchCase[458,476]
      consequent: ExpressionStatement[469,476]
        expression: CallExpression[469,475]
          callee: Identifier[469,473] name="last"
  body[5]: ClassDeclaration[479,620]
    id: Identifier[485,495] name="Generators"
    body: ClassBody[496,620]
      body[0]: MethodDefinition[499,510] kind="method"
        key: Identifier[500,505] name="first"
        value: FunctionExpression[505,510] generator
          body: BlockStatement[508,510]
      body[1]: MethodDefinition[512,530] kind="method"
        key: Identifier[519,525] name="second"
        value: FunctionExpression[525,530] generator async
          body: BlockStatement[528,530]
      body[2]: MethodDefinition[532,552] computed static kind="method"
        key: Identifier[541,546] name="third"
        value: FunctionExpression[547,552] generator
          body: BlockStatement[550,552]
      body[3]: MethodDefinition[554,580] static kind="method"
        key: PrivateIdentifier[568,575] name="fourth"
        value: FunctionExpression[575,580] generator async
          body: BlockStatement[578,580]
      body[4]: MethodDefinition[582,600] kind="method"
        key: Literal[583,595] value="fifth name" raw="\"fifth name\""
        value: FunctionExpression[595,600] generator
          body: BlockStatement[598,600]
      body[5]: MethodDefinition[602,618] kind="method"
        key: Identifier[608,613] name="sixth"
        value: FunctionExpression[613,618] async
          body: BlockStatement[616,618]
  body[6]: ExpressionStatement[621,674]
    expression: ObjectExpression[622,672]
      properties[0]: Property[624,635] method kind="init"
        key: Identifier[625,630] name="first"
        value: FunctionExpression[630,635] generator
          body: BlockStatement[633,635]
      properties[1]: Property[637,655] method kind="init"
        key: Identifier[644,650] name="second"
        value: FunctionExpression[650,655] generator async
          body: BlockStatement[653,655]
      properties[2]: Property[657,670] computed method kind="init"
        key: Identifier[659,664] name="third"
        value: FunctionExpression[665,670] generator
          body: BlockStatement[668,670]
```

## prints {"mode":"beautify"}: code

```
import data from "./data.json" with { type: "json" };
import "./side-effect.json" with { type: "json" };
export * from "./all.json" with { type: "json" };
export { name } from "./named.json" with { type: "json", other: "value" };
switch (value) {
  case 1:
    first();
    second();
    break;
  case 2:
  case 3: {
    third();
  }
  case 4:
    {
      fourth();
    }
    break;
  case 5:
    switch (other) {
      case 6:
        inner({ name: value, another: other });
    }
  case 7:
  default:
    last();
}
class Generators {
  *first() {}
  async *second() {}
  static *[third]() {}
  static async *#fourth() {}
  *"fifth name"() {}
  async sixth() {}
}
({ *first() {}, async *second() {}, *[third]() {} });
```

## prints {"mode":"minify"}: code

```
import data from"./data.json"with{type:"json"};import"./side-effect.json"with{type:"json"};export*from"./all.json"with{type:"json"};export{name}from"./named.json"with{type:"json",other:"value"};switch(value){case 1:first();second();break;case 2:case 3:{third()}case 4:{fourth()}break;case 5:switch(other){case 6:inner({name:value,another:other})}case 7:default:last()}class Generators{*first(){}async*second(){}static*[third](){}static async*#fourth(){}*"fifth name"(){}async sixth(){}}({*first(){},async*second(){},*[third](){}});
```

## prints {"mode":"copy"}: code

```
import data from "./data.json" with { type: "json" };
import "./side-effect.json" with { type: "json" };
export * from "./all.json" with { type: "json" };
export { name } from "./named.json" with { type: "json", other: "value" };
switch (value) {
	case 1:
		first();
		second();
		break;
	case 2:
	case 3: {
		third();
	}
	case 4:
		{
			fourth();
		}
		break;
	case 5:
		switch (other) {
			case 6:
				inner({ name: value, another: other });
		}
	case 7:
	default:
		last();
}
class Generators {
	*first() {}
	async *second() {}
	static *[third]() {}
	static async *#fourth() {}
	*"fifth name"() {}
	async sixth() {}
}
({ *first() {}, async *second() {}, *[third]() {} });

```
