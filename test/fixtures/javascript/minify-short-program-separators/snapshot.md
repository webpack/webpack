## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,152|75,152|73,75]// const[153,158] name[159,162] =[163,164] [[165,166] ][166,167] ;[167,168] const[169,174] name[175,181] =[182,183] {[184,185] name[186,187] :[187,188] num[189,190] }[191,192] ;[192,193] [[194,195] name[195,201] .[201,202] name[202,203] ][203,204] =[205,206] [[207,208] num[208,209] ][209,210] ;[210,211] name[212,215] .[215,216] name[216,220] ([220,221] name[221,227] .[227,228] name[228,229] )[229,230] ;[230,231] const[232,237] name[238,243] =[244,245] {[246,247] name[248,249] :[249,250] num[251,252] }[253,254] ;[254,255] [[256,257] name[257,262] .[262,263] name[263,264] ][264,265] =[266,267] [[268,269] num[269,270] ][270,271] ;[271,272] name[273,276] .[276,277] name[277,281] ([281,282] name[282,287] .[287,288] name[288,289] )[289,290] ;[290,291] const[292,297] name[298,302] =[303,304] {[305,306] name[307,308] :[308,309] num[310,311] ,[311,312] name[313,317] :[317,318] string[319,331|320,330]="use strict" }[332,333] ;[333,334] [[335,336] name[336,340] .[340,341] name[341,342] =[343,344] num[345,346] ][346,347] =[348,349] [[350,351] ][351,352] ;[352,353] name[354,357] .[357,358] name[358,362] ([362,363] name[363,367] .[367,368] name[368,369] )[369,370] ,[370,371] ([372,373] {[373,374] name[375,376] :[376,377] name[378,382] .[382,383] name[383,384] }[385,386] =[387,388] {[389,390] name[391,392] :[392,393] num[394,395] }[396,397] )[397,398] ,[398,399] name[400,403] .[403,404] name[404,408] ([408,409] name[409,413] .[413,414] name[414,415] )[415,416] ;[416,417] function[418,426] name[427,430] ([430,431] name[431,436] )[436,437] {[438,439] string[441,453|442,452]="use strict" ;[453,454] name[456,459] .[459,460] name[460,464] ([464,465] name[465,470] )[470,471] ,[471,472] name[473,479] .[479,480] name[480,481] ++/--[481,483] ,[483,484] name[485,488] .[488,489] name[489,493] ([493,494] this[494,498] ==/!=/===/!==[499,502] name[503,512] )[512,513] ;[513,514] try[516,519] {[520,521] name[524,527] .[527,528] name[528,532] ([532,533] name[533,539] .[539,540] name[540,541] )[541,542] ;[542,543] name[546,549] .[549,550] name[550,554] ([554,555] name[555,562] )[562,563] ;[563,564] }[566,567] catch[568,573] ([574,575] name[575,580] )[580,581] {[582,583] name[586,589] .[589,590] name[590,594] ([594,595] name[595,600] .[600,601] name[601,605] )[605,606] ,[606,607] name[608,611] .[611,612] name[612,616] ([616,617] name[617,622] )[622,623] ;[623,624] }[626,627] }[628,629] name[630,633] ([633,634] num[634,635] )[635,636] ;[636,637] name[638,644] .[644,645] name[645,652] =[653,654] name[655,658] ;[658,659] end=660
```

## parses: tree

```
Program[0,660] sourceType="module"
  body[0]: VariableDeclaration[153,168] kind="const"
    declarations: VariableDeclarator[159,167]
      id: Identifier[159,162] name="log"
      init: ArrayExpression[165,167]
  body[1]: VariableDeclaration[169,193] kind="const"
    declarations: VariableDeclarator[175,192]
      id: Identifier[175,181] name="record"
      init: ObjectExpression[184,192]
        properties: Property[186,190] kind="init"
          key: Identifier[186,187] name="n"
          value: Literal[189,190] value=1 raw="1"
  body[2]: ExpressionStatement[194,211]
    expression: AssignmentExpression[194,210] operator="="
      left: ArrayPattern[194,204]
        elements: MemberExpression[195,203]
          object: Identifier[195,201] name="record"
          property: Identifier[202,203] name="n"
      right: ArrayExpression[207,210]
        elements: Literal[208,209] value=2 raw="2"
  body[3]: ExpressionStatement[212,231]
    expression: CallExpression[212,230]
      callee: MemberExpression[212,220]
        object: Identifier[212,215] name="log"
        property: Identifier[216,220] name="push"
      arguments: MemberExpression[221,229]
        object: Identifier[221,227] name="record"
        property: Identifier[228,229] name="n"
  body[4]: VariableDeclaration[232,255] kind="const"
    declarations: VariableDeclarator[238,254]
      id: Identifier[238,243] name="other"
      init: ObjectExpression[246,254]
        properties: Property[248,252] kind="init"
          key: Identifier[248,249] name="n"
          value: Literal[251,252] value=1 raw="1"
  body[5]: ExpressionStatement[256,272]
    expression: AssignmentExpression[256,271] operator="="
      left: ArrayPattern[256,265]
        elements: MemberExpression[257,264]
          object: Identifier[257,262] name="other"
          property: Identifier[263,264] name="n"
      right: ArrayExpression[268,271]
        elements: Literal[269,270] value=3 raw="3"
  body[6]: ExpressionStatement[273,291]
    expression: CallExpression[273,290]
      callee: MemberExpression[273,281]
        object: Identifier[273,276] name="log"
        property: Identifier[277,281] name="push"
      arguments: MemberExpression[282,289]
        object: Identifier[282,287] name="other"
        property: Identifier[288,289] name="n"
  body[7]: VariableDeclaration[292,334] kind="const"
    declarations: VariableDeclarator[298,333]
      id: Identifier[298,302] name="last"
      init: ObjectExpression[305,333]
        properties[0]: Property[307,311] kind="init"
          key: Identifier[307,308] name="n"
          value: Literal[310,311] value=1 raw="1"
        properties[1]: Property[313,331] kind="init"
          key: Identifier[313,317] name="text"
          value: Literal[319,331] value="use strict" raw="\"use strict\""
  body[8]: ExpressionStatement[335,353]
    expression: AssignmentExpression[335,352] operator="="
      left: ArrayPattern[335,347]
        elements: AssignmentPattern[336,346]
          left: MemberExpression[336,342]
            object: Identifier[336,340] name="last"
            property: Identifier[341,342] name="n"
          right: Literal[345,346] value=4 raw="4"
      right: ArrayExpression[350,352]
  body[9]: ExpressionStatement[354,417]
    expression: SequenceExpression[354,416]
      expressions[0]: CallExpression[354,370]
        callee: MemberExpression[354,362]
          object: Identifier[354,357] name="log"
          property: Identifier[358,362] name="push"
        arguments: MemberExpression[363,369]
          object: Identifier[363,367] name="last"
          property: Identifier[368,369] name="n"
      expressions[1]: AssignmentExpression[373,397] operator="="
        left: ObjectPattern[373,386]
          properties: Property[375,384] kind="init"
            key: Identifier[375,376] name="n"
            value: MemberExpression[378,384]
              object: Identifier[378,382] name="last"
              property: Identifier[383,384] name="n"
        right: ObjectExpression[389,397]
          properties: Property[391,395] kind="init"
            key: Identifier[391,392] name="n"
            value: Literal[394,395] value=5 raw="5"
      expressions[2]: CallExpression[400,416]
        callee: MemberExpression[400,408]
          object: Identifier[400,403] name="log"
          property: Identifier[404,408] name="push"
        arguments: MemberExpression[409,415]
          object: Identifier[409,413] name="last"
          property: Identifier[414,415] name="n"
  body[10]: FunctionDeclaration[418,629]
    id: Identifier[427,430] name="run"
    params: Identifier[431,436] name="value"
    body: BlockStatement[438,629]
      body[0]: ExpressionStatement[441,454] directive="use strict"
        expression: Literal[441,453] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[456,514]
        expression: SequenceExpression[456,513]
          expressions[0]: CallExpression[456,471]
            callee: MemberExpression[456,464]
              object: Identifier[456,459] name="log"
              property: Identifier[460,464] name="push"
            arguments: Identifier[465,470] name="value"
          expressions[1]: UpdateExpression[473,483] operator="++"
            argument: MemberExpression[473,481]
              object: Identifier[473,479] name="record"
              property: Identifier[480,481] name="n"
          expressions[2]: CallExpression[485,513]
            callee: MemberExpression[485,493]
              object: Identifier[485,488] name="log"
              property: Identifier[489,493] name="push"
            arguments: BinaryExpression[494,512] operator="==="
              left: ThisExpression[494,498]
              right: Identifier[503,512] name="undefined"
      body[2]: TryStatement[516,627]
        block: BlockStatement[520,567]
          body[0]: ExpressionStatement[524,543]
            expression: CallExpression[524,542]
              callee: MemberExpression[524,532]
                object: Identifier[524,527] name="log"
                property: Identifier[528,532] name="push"
              arguments: MemberExpression[533,541]
                object: Identifier[533,539] name="record"
                property: Identifier[540,541] name="n"
          body[1]: ExpressionStatement[546,564]
            expression: CallExpression[546,563]
              callee: MemberExpression[546,554]
                object: Identifier[546,549] name="log"
                property: Identifier[550,554] name="push"
              arguments: Identifier[555,562] name="missing"
        handler: CatchClause[568,627]
          param: Identifier[575,580] name="error"
          body: BlockStatement[582,627]
            body: ExpressionStatement[586,624]
              expression: SequenceExpression[586,623]
                expressions[0]: CallExpression[586,606]
                  callee: MemberExpression[586,594]
                    object: Identifier[586,589] name="log"
                    property: Identifier[590,594] name="push"
                  arguments: MemberExpression[595,605]
                    object: Identifier[595,600] name="error"
                    property: Identifier[601,605] name="name"
                expressions[1]: CallExpression[608,623]
                  callee: MemberExpression[608,616]
                    object: Identifier[608,611] name="log"
                    property: Identifier[612,616] name="push"
                  arguments: Identifier[617,622] name="value"
  body[11]: ExpressionStatement[630,637]
    expression: CallExpression[630,636]
      callee: Identifier[630,633] name="run"
      arguments: Literal[634,635] value=6 raw="6"
  body[12]: ExpressionStatement[638,659]
    expression: AssignmentExpression[638,658] operator="="
      left: MemberExpression[638,652]
        object: Identifier[638,644] name="module"
        property: Identifier[645,652] name="exports"
      right: Identifier[655,658] name="log"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const record = { n: 1 };
[record.n] = [2];
log.push(record.n);
const other = { n: 1 };
[other.n] = [3];
log.push(other.n);
const last = { n: 1, text: "use strict" };
[last.n = 4] = [];
log.push(last.n), ({ n: last.n } = { n: 5 }), log.push(last.n);
function run(value) {
  "use strict";
  log.push(value), record.n++, log.push(this === undefined);
  try {
    log.push(record.n);
    log.push(missing);
  } catch (error) {
    log.push(error.name), log.push(value);
  }
}
run(6);
module.exports = log;
```

## prints {"mode":"minify"}: code

```
const log=[];const record={n:1};[record.n]=[2];log.push(record.n);const other={n:1};[other.n]=[3];log.push(other.n);const last={n:1,text:"use strict"};[last.n=4]=[];log.push(last.n),({n:last.n}={n:5}),log.push(last.n);function run(value){"use strict";log.push(value),record.n++,log.push(this===undefined);try{log.push(record.n);log.push(missing)}catch(error){log.push(error.name),log.push(value)}}run(6);module.exports=log;
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const log=[],record={n:1};[record.n]=[2];log.push(record.n);const other={n:1};[other.n]=[3];log.push(other.n);const last={n:1,text:"use strict"};[last.n=4]=[];log.push(last.n);({n:last.n}={n:5});log.push(last.n);function run(o){"use strict";log.push(o);record.n++;log.push(this===void 0);try{log.push(record.n);log.push(missing)}catch(n){log.push(n.name);log.push(o)}}run(6);module.exports=log;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],record={n:1};[record.n]=[2];log.push(record.n);const other={n:1};[other.n]=[3];log.push(other.n);const last={n:1,text:"use strict"};[last.n=4]=[];log.push(last.n);({n:last.n}={n:5});log.push(last.n);function run(value){"use strict";log.push(value);record.n++;log.push(void 0===this);try{log.push(record.n);log.push(missing)}catch(error){log.push(error.name);log.push(value)}}run(6);module.exports=log;
```

## prints {"mode":"minify","compress":{"comparisons":false,"conditionals":false,"sequences":false},"mangle":false}: code

```
const log=[],record={n:1};[record.n]=[2];log.push(record.n);const other={n:1};[other.n]=[3];log.push(other.n);const last={n:1,text:"use strict"};[last.n=4]=[];log.push(last.n),({n:last.n}={n:5}),log.push(last.n);function run(value){"use strict";log.push(value),record.n++,log.push(this===void 0);try{log.push(record.n);log.push(missing)}catch(error){log.push(error.name),log.push(value)}}run(6);module.exports=log;
```

## prints {"mode":"copy"}: code

```
// Whether `;` or `,` parts two expression statements is what gzip codes
// smallest, but one opening with a brace, a string or `function` stays joined.
const log = [];
const record = { n: 1 };
[record.n] = [2];
log.push(record.n);
const other = { n: 1 };
[other.n] = [3];
log.push(other.n);
const last = { n: 1, text: "use strict" };
[last.n = 4] = [];
log.push(last.n), ({ n: last.n } = { n: 5 }), log.push(last.n);
function run(value) {
	"use strict";
	log.push(value), record.n++, log.push(this === undefined);
	try {
		log.push(record.n);
		log.push(missing);
	} catch (error) {
		log.push(error.name), log.push(value);
	}
}
run(6);
module.exports = log;

```
