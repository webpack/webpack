## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] const[19,24] name[25,32] =[33,34] regexp[35,54|36,51|52,54]=/(?<letter>a)(b)/dg ;[54,55] const[56,61] name[62,68] =[69,70] name[71,78] .[78,79] name[79,83] ([83,84] string[84,92|85,91]="zab ab" )[92,93] ;[93,94] name[95,102] .[102,103] name[103,106] ([106,107] name[107,113] [[113,114] num[114,115] ][115,116] ,[116,117] name[118,124] .[124,125] name[125,131] .[131,132] name[132,138] ,[138,139] name[140,144] .[144,145] name[145,154] ([154,155] name[155,161] .[161,162] name[162,169] )[169,170] ,[170,171] name[172,179] .[179,180] name[180,189] )[189,190] ;[190,191] name[192,199] .[199,200] name[200,203] ([203,204] string[204,211|205,210]="ab ab" .[211,212] name[212,219] ([219,220] name[220,227] ,[227,228] ([229,230] ...[230,233] name[233,239] )[239,240] =>[241,243] {[244,245] name[247,253] .[253,254] name[254,258] ([258,259] name[259,265] [[265,266] num[266,267] ][267,268] ,[268,269] name[270,276] [[276,277] num[277,278] ][278,279] ,[279,280] name[281,287] [[287,288] num[288,289] ][289,290] ,[290,291] name[292,298] [[298,299] num[299,300] ][300,301] )[301,302] ;[302,303] return[305,311] name[312,318] [[318,319] num[319,320] ][320,321] .[321,322] name[322,333] ([333,334] )[334,335] ;[335,336] }[337,338] )[338,339] ,[339,340] name[341,347] .[347,348] name[348,352] ([352,353] string[353,356|354,355]="|" )[356,357] ,[357,358] name[359,366] .[366,367] name[367,376] )[376,377] ;[377,378] try[379,382] {[383,384] const[386,391] name[392,395] =[396,397] new[398,401] name[402,408] ([408,409] string[409,436|410,435]="[\\p{ASCII}&&\\p{Letter}]" ,[436,437] string[438,441|439,440]="v" )[441,442] ;[442,443] name[445,452] .[452,453] name[453,456] ([456,457] name[457,460] .[460,461] name[461,465] ([465,466] string[466,469|467,468]="a" )[469,470] ,[470,471] name[472,475] .[475,476] name[476,480] ([480,481] string[481,484|482,483]="1" )[484,485] ,[485,486] name[487,490] .[490,491] name[491,495] ([495,496] string[496,499|497,498]="é" )[499,500] )[500,501] ;[501,502] }[503,504] catch[505,510] ([511,512] name[512,517] )[517,518] {[519,520] name[521,528] .[528,529] name[529,532] ([532,533] name[533,538] .[538,539] name[539,543] )[543,544] ;[544,545] }[546,547] end=548
```

## parses: tree

```
Program[0,548] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: VariableDeclaration[19,55] kind="const"
    declarations: VariableDeclarator[25,54]
      id: Identifier[25,32] name="pattern"
      init: Literal[35,54] raw="/(?<letter>a)(b)/dg"
  body[2]: VariableDeclaration[56,94] kind="const"
    declarations: VariableDeclarator[62,93]
      id: Identifier[62,68] name="result"
      init: CallExpression[71,93]
        callee: MemberExpression[71,83]
          object: Identifier[71,78] name="pattern"
          property: Identifier[79,83] name="exec"
        arguments: Literal[84,92] value="zab ab" raw="\"zab ab\""
  body[3]: ExpressionStatement[95,191]
    expression: CallExpression[95,190]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments[0]: MemberExpression[107,116] computed
        object: Identifier[107,113] name="result"
        property: Literal[114,115] value=0 raw="0"
      arguments[1]: MemberExpression[118,138]
        object: MemberExpression[118,131]
          object: Identifier[118,124] name="result"
          property: Identifier[125,131] name="groups"
        property: Identifier[132,138] name="letter"
      arguments[2]: CallExpression[140,170]
        callee: MemberExpression[140,154]
          object: Identifier[140,144] name="JSON"
          property: Identifier[145,154] name="stringify"
        arguments: MemberExpression[155,169]
          object: Identifier[155,161] name="result"
          property: Identifier[162,169] name="indices"
      arguments[3]: MemberExpression[172,189]
        object: Identifier[172,179] name="pattern"
        property: Identifier[180,189] name="lastIndex"
  body[4]: ExpressionStatement[192,378]
    expression: CallExpression[192,377]
      callee: MemberExpression[192,203]
        object: Identifier[192,199] name="console"
        property: Identifier[200,203] name="log"
      arguments[0]: CallExpression[204,339]
        callee: MemberExpression[204,219]
          object: Literal[204,211] value="ab ab" raw="\"ab ab\""
          property: Identifier[212,219] name="replace"
        arguments[0]: Identifier[220,227] name="pattern"
        arguments[1]: ArrowFunctionExpression[229,338]
          params: RestElement[230,239]
            argument: Identifier[233,239] name="values"
          body: BlockStatement[244,338]
            body[0]: ExpressionStatement[247,303]
              expression: CallExpression[247,302]
                callee: MemberExpression[247,258]
                  object: Identifier[247,253] name="events"
                  property: Identifier[254,258] name="push"
                arguments[0]: MemberExpression[259,268] computed
                  object: Identifier[259,265] name="values"
                  property: Literal[266,267] value=0 raw="0"
                arguments[1]: MemberExpression[270,279] computed
                  object: Identifier[270,276] name="values"
                  property: Literal[277,278] value=1 raw="1"
                arguments[2]: MemberExpression[281,290] computed
                  object: Identifier[281,287] name="values"
                  property: Literal[288,289] value=2 raw="2"
                arguments[3]: MemberExpression[292,301] computed
                  object: Identifier[292,298] name="values"
                  property: Literal[299,300] value=3 raw="3"
            body[1]: ReturnStatement[305,336]
              argument: CallExpression[312,335]
                callee: MemberExpression[312,333]
                  object: MemberExpression[312,321] computed
                    object: Identifier[312,318] name="values"
                    property: Literal[319,320] value=1 raw="1"
                  property: Identifier[322,333] name="toUpperCase"
      arguments[1]: CallExpression[341,357]
        callee: MemberExpression[341,352]
          object: Identifier[341,347] name="events"
          property: Identifier[348,352] name="join"
        arguments: Literal[353,356] value="|" raw="\"|\""
      arguments[2]: MemberExpression[359,376]
        object: Identifier[359,366] name="pattern"
        property: Identifier[367,376] name="lastIndex"
  body[5]: TryStatement[379,547]
    block: BlockStatement[383,504]
      body[0]: VariableDeclaration[386,443] kind="const"
        declarations: VariableDeclarator[392,442]
          id: Identifier[392,395] name="set"
          init: NewExpression[398,442]
            callee: Identifier[402,408] name="RegExp"
            arguments[0]: Literal[409,436] value="[\\p{ASCII}&&\\p{Letter}]" raw="\"[\\\\p{ASCII}&&\\\\p{Letter}]\""
            arguments[1]: Literal[438,441] value="v" raw="\"v\""
      body[1]: ExpressionStatement[445,502]
        expression: CallExpression[445,501]
          callee: MemberExpression[445,456]
            object: Identifier[445,452] name="console"
            property: Identifier[453,456] name="log"
          arguments[0]: CallExpression[457,470]
            callee: MemberExpression[457,465]
              object: Identifier[457,460] name="set"
              property: Identifier[461,465] name="test"
            arguments: Literal[466,469] value="a" raw="\"a\""
          arguments[1]: CallExpression[472,485]
            callee: MemberExpression[472,480]
              object: Identifier[472,475] name="set"
              property: Identifier[476,480] name="test"
            arguments: Literal[481,484] value="1" raw="\"1\""
          arguments[2]: CallExpression[487,500]
            callee: MemberExpression[487,495]
              object: Identifier[487,490] name="set"
              property: Identifier[491,495] name="test"
            arguments: Literal[496,499] value="é" raw="\"é\""
    handler: CatchClause[505,547]
      param: Identifier[512,517] name="error"
      body: BlockStatement[519,547]
        body: ExpressionStatement[521,545]
          expression: CallExpression[521,544]
            callee: MemberExpression[521,532]
              object: Identifier[521,528] name="console"
              property: Identifier[529,532] name="log"
            arguments: MemberExpression[533,543]
              object: Identifier[533,538] name="error"
              property: Identifier[539,543] name="name"
```

## prints {"mode":"beautify"}: code

```
const events = [];
const pattern = /(?<letter>a)(b)/dg;
const result = pattern.exec("zab ab");
console.log(
  result[0],
  result.groups.letter,
  JSON.stringify(result.indices),
  pattern.lastIndex
);
console.log(
  "ab ab".replace(
    pattern,
    (...values) => {
      events.push(values[0], values[1], values[2], values[3]);
      return values[1].toUpperCase();
    }
  ),
  events.join("|"),
  pattern.lastIndex
);
try {
  const set = new RegExp("[\\p{ASCII}&&\\p{Letter}]", "v");
  console.log(set.test("a"), set.test("1"), set.test("é"));
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
const events=[];const pattern=/(?<letter>a)(b)/dg;const result=pattern.exec("zab ab");console.log(result[0],result.groups.letter,JSON.stringify(result.indices),pattern.lastIndex);console.log("ab ab".replace(pattern,(...values)=>{events.push(values[0],values[1],values[2],values[3]);return values[1].toUpperCase()}),events.join("|"),pattern.lastIndex);try{const set=new RegExp("[\\p{ASCII}&&\\p{Letter}]","v");console.log(set.test("a"),set.test("1"),set.test("é"))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const events=[];const pattern=/(?<letter>a)(b)/dg;const result=pattern.exec("zab ab");console.log(result[0],result.groups.letter,JSON.stringify(result.indices),pattern.lastIndex);console.log("ab ab".replace(pattern,(...values)=>{events.push(values[0],values[1],values[2],values[3]);return values[1].toUpperCase()}),events.join("|"),pattern.lastIndex);try{const set=new RegExp("[\\p{ASCII}&&\\p{Letter}]","v");console.log(set.test("a"),set.test("1"),set.test("é"))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
const events=[],pattern=/(?<letter>a)(b)/dg,result=pattern.exec("zab ab");console.log(result[0],result.groups.letter,JSON.stringify(result.indices),pattern.lastIndex),console.log("ab ab".replace(pattern,(...values)=>(events.push(values[0],values[1],values[2],values[3]),values[1].toUpperCase())),events.join("|"),pattern.lastIndex);try{let set=RegExp("[\\p{ASCII}&&\\p{Letter}]","v");console.log(set.test("a"),set.test("1"),set.test("é"))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let e=[],t=/(?<letter>a)(b)/dg,s=t.exec("zab ab");console.log(s[0],s.groups.letter,JSON.stringify(s.indices),t.lastIndex),console.log("ab ab".replace(t,(...t)=>(e.push(t[0],t[1],t[2],t[3]),t[1].toUpperCase())),e.join("|"),t.lastIndex);try{let e=RegExp("[\\p{ASCII}&&\\p{Letter}]","v");console.log(e.test("a"),e.test("1"),e.test("é"))}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
const events=[],pattern=/(?<letter>a)(b)/dg,result=pattern.exec("zab ab");console.log(result[0],result.groups.letter,JSON.stringify(result.indices),pattern.lastIndex),console.log("ab ab".replace(pattern,(...values)=>(events.push(values[0],values[1],values[2],values[3]),values[1].toUpperCase())),events.join("|"),pattern.lastIndex);try{let set=RegExp("[\\p{ASCII}&&\\p{Letter}]","v");console.log(set.test("a"),set.test("1"),set.test("é"))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
const events=[],pattern=/(?<letter>a)(b)/dg,result=pattern.exec("zab ab")
console.log(result[0],result.groups.letter,JSON.stringify(result.indices),pattern.lastIndex)
console.log("ab ab".replace(pattern,(...e)=>(events.push(e[0],e[1],e[2],e[3]),e[1].toUpperCase())),events.join("|"),pattern.lastIndex)
try{let e=RegExp("[\\p{ASCII}&&\\p{Letter}]","v")
console.log(e.test("a"),e.test("1"),e.test("é"))}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
const events = [];
const pattern = /(?<letter>a)(b)/dg;
const result = pattern.exec("zab ab");
console.log(result[0], result.groups.letter, JSON.stringify(result.indices), pattern.lastIndex);
console.log("ab ab".replace(pattern, (...values) => {
	events.push(values[0], values[1], values[2], values[3]);
	return values[1].toUpperCase();
}), events.join("|"), pattern.lastIndex);
try {
	const set = new RegExp("[\\p{ASCII}&&\\p{Letter}]", "v");
	console.log(set.test("a"), set.test("1"), set.test("é"));
} catch (error) { console.log(error.name); }

```
