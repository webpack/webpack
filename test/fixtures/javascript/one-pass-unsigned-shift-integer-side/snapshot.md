## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,110|75,110|73,75]// function[111,119] name[120,125] ([125,126] name[126,131] ,[131,132] name[133,138] )[138,139] {[140,141] return[143,149] [[150,151] ([151,152] name[152,157] |[158,159] num[160,161] )[161,162] <</>>/>>>[163,166] name[167,172] ,[172,173] name[174,179] <</>>/>>>[180,183] ([184,185] name[185,190] |[191,192] num[193,194] )[194,195] ,[195,196] ([197,198] name[198,203] |[204,205] num[206,207] )[207,208] <</>>/>>>[209,212] ([213,214] name[214,219] |[220,221] num[222,223] )[223,224] ][224,225] ;[225,226] }[227,228] comment[229,290|231,290|229,231]// function[291,299] name[300,304] ([304,305] name[305,310] ,[310,311] name[312,317] )[317,318] {[319,320] return[322,328] [[329,330] ([330,331] name[331,336] |[337,338] num[339,340] )[340,341] <</>>/>>>[342,345] name[346,350] ([350,351] name[351,356] )[356,357] ,[357,358] ([359,360] name[360,365] |[366,367] num[368,369] )[369,370] <</>>/>>>[371,373] name[374,379] ,[379,380] ([381,382] name[382,387] |[388,389] num[390,391] )[391,392] &[393,394] name[395,400] ][400,401] ;[401,402] }[403,404] function[405,413] name[414,418] ([418,419] name[419,424] )[424,425] {[426,427] name[429,436] .[436,437] name[437,440] ([440,441] string[441,447|442,446]="next" ,[447,448] name[449,454] )[454,455] ;[455,456] return[458,464] name[465,470] +/-[471,472] num[473,474] ;[474,475] }[476,477] name[478,485] .[485,486] name[486,489] ([489,490] name[490,495] ([495,496] +/-[496,497] num[497,498] ,[498,499] num[500,501] )[501,502] ,[502,503] name[504,509] ([509,510] num[510,513] ,[513,514] num[515,516] )[516,517] ,[517,518] name[519,524] ([524,525] num[525,526] **[527,529] num[530,532] +/-[533,534] num[535,536] ,[536,537] num[538,540] )[540,541] )[541,542] ;[542,543] name[544,551] .[551,552] name[552,555] ([555,556] name[556,560] ([560,561] +/-[561,562] num[562,563] ,[563,564] num[565,566] )[566,567] ,[567,568] name[569,573] ([573,574] num[574,575] ,[575,576] num[577,578] )[578,579] )[579,580] ;[580,581] try[582,585] {[586,587] name[589,594] ([594,595] num[595,597]=1n ,[597,598] num[599,600] )[600,601] ;[601,602] }[603,604] catch[605,610] ([611,612] name[612,617] )[617,618] {[619,620] name[622,629] .[629,630] name[630,633] ([633,634] name[634,639] .[639,640] name[640,644] )[644,645] ;[645,646] }[647,648] end=649
```

## parses: tree

```
Program[0,649] sourceType="module"
  body[0]: FunctionDeclaration[111,228]
    id: Identifier[120,125] name="shift"
    params[0]: Identifier[126,131] name="value"
    params[1]: Identifier[133,138] name="count"
    body: BlockStatement[140,228]
      body: ReturnStatement[143,226]
        argument: ArrayExpression[150,225]
          elements[0]: BinaryExpression[151,172] operator=">>>"
            left: BinaryExpression[152,161] operator="|"
              left: Identifier[152,157] name="value"
              right: Literal[160,161] value=0 raw="0"
            right: Identifier[167,172] name="count"
          elements[1]: BinaryExpression[174,195] operator=">>>"
            left: Identifier[174,179] name="value"
            right: BinaryExpression[185,194] operator="|"
              left: Identifier[185,190] name="count"
              right: Literal[193,194] value=0 raw="0"
          elements[2]: BinaryExpression[197,224] operator=">>>"
            left: BinaryExpression[198,207] operator="|"
              left: Identifier[198,203] name="value"
              right: Literal[206,207] value=0 raw="0"
            right: BinaryExpression[214,223] operator="|"
              left: Identifier[214,219] name="count"
              right: Literal[222,223] value=0 raw="0"
  body[1]: FunctionDeclaration[291,404]
    id: Identifier[300,304] name="kept"
    params[0]: Identifier[305,310] name="value"
    params[1]: Identifier[312,317] name="count"
    body: BlockStatement[319,404]
      body: ReturnStatement[322,402]
        argument: ArrayExpression[329,401]
          elements[0]: BinaryExpression[330,357] operator=">>>"
            left: BinaryExpression[331,340] operator="|"
              left: Identifier[331,336] name="value"
              right: Literal[339,340] value=0 raw="0"
            right: CallExpression[346,357]
              callee: Identifier[346,350] name="next"
              arguments: Identifier[351,356] name="count"
          elements[1]: BinaryExpression[359,379] operator=">>"
            left: BinaryExpression[360,369] operator="|"
              left: Identifier[360,365] name="value"
              right: Literal[368,369] value=0 raw="0"
            right: Identifier[374,379] name="count"
          elements[2]: BinaryExpression[381,400] operator="&"
            left: BinaryExpression[382,391] operator="|"
              left: Identifier[382,387] name="value"
              right: Literal[390,391] value=0 raw="0"
            right: Identifier[395,400] name="count"
  body[2]: FunctionDeclaration[405,477]
    id: Identifier[414,418] name="next"
    params: Identifier[419,424] name="count"
    body: BlockStatement[426,477]
      body[0]: ExpressionStatement[429,456]
        expression: CallExpression[429,455]
          callee: MemberExpression[429,440]
            object: Identifier[429,436] name="console"
            property: Identifier[437,440] name="log"
          arguments[0]: Literal[441,447] value="next" raw="\"next\""
          arguments[1]: Identifier[449,454] name="count"
      body[1]: ReturnStatement[458,475]
        argument: BinaryExpression[465,474] operator="+"
          left: Identifier[465,470] name="count"
          right: Literal[473,474] value=1 raw="1"
  body[3]: ExpressionStatement[478,543]
    expression: CallExpression[478,542]
      callee: MemberExpression[478,489]
        object: Identifier[478,485] name="console"
        property: Identifier[486,489] name="log"
      arguments[0]: CallExpression[490,502]
        callee: Identifier[490,495] name="shift"
        arguments[0]: UnaryExpression[496,498] prefix operator="-"
          argument: Literal[497,498] value=1 raw="1"
        arguments[1]: Literal[500,501] value=0 raw="0"
      arguments[1]: CallExpression[504,517]
        callee: Identifier[504,509] name="shift"
        arguments[0]: Literal[510,513] value=4.7 raw="4.7"
        arguments[1]: Literal[515,516] value=1 raw="1"
      arguments[2]: CallExpression[519,541]
        callee: Identifier[519,524] name="shift"
        arguments[0]: BinaryExpression[525,536] operator="+"
          left: BinaryExpression[525,532] operator="**"
            left: Literal[525,526] value=2 raw="2"
            right: Literal[530,532] value=33 raw="33"
          right: Literal[535,536] value=5 raw="5"
        arguments[1]: Literal[538,540] value=33 raw="33"
  body[4]: ExpressionStatement[544,581]
    expression: CallExpression[544,580]
      callee: MemberExpression[544,555]
        object: Identifier[544,551] name="console"
        property: Identifier[552,555] name="log"
      arguments[0]: CallExpression[556,567]
        callee: Identifier[556,560] name="kept"
        arguments[0]: UnaryExpression[561,563] prefix operator="-"
          argument: Literal[562,563] value=1 raw="1"
        arguments[1]: Literal[565,566] value=0 raw="0"
      arguments[1]: CallExpression[569,579]
        callee: Identifier[569,573] name="kept"
        arguments[0]: Literal[574,575] value=9 raw="9"
        arguments[1]: Literal[577,578] value=2 raw="2"
  body[5]: TryStatement[582,648]
    block: BlockStatement[586,604]
      body: ExpressionStatement[589,602]
        expression: CallExpression[589,601]
          callee: Identifier[589,594] name="shift"
          arguments[0]: Literal[595,597] value=1n raw="1n"
          arguments[1]: Literal[599,600] value=1 raw="1"
    handler: CatchClause[605,648]
      param: Identifier[612,617] name="error"
      body: BlockStatement[619,648]
        body: ExpressionStatement[622,646]
          expression: CallExpression[622,645]
            callee: MemberExpression[622,633]
              object: Identifier[622,629] name="console"
              property: Identifier[630,633] name="log"
            arguments: MemberExpression[634,644]
              object: Identifier[634,639] name="error"
              property: Identifier[640,644] name="name"
```

## prints {"mode":"beautify"}: code

```
function shift(value, count) {
  return [
    (value | 0) >>> count,
    value >>> (count | 0),
    (value | 0) >>> (count | 0)
  ];
}
function kept(value, count) {
  return [
    (value | 0) >>> next(count),
    (value | 0) >> count,
    (value | 0) & count
  ];
}
function next(count) {
  console.log("next", count);
  return count + 1;
}
console.log(shift(-1, 0), shift(4.7, 1), shift(2 ** 33 + 5, 33));
console.log(kept(-1, 0), kept(9, 2));
try {
  shift(1n, 1);
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function shift(value,count){return[(value|0)>>>count,value>>>(count|0),(value|0)>>>(count|0)]}function kept(value,count){return[(value|0)>>>next(count),(value|0)>>count,(value|0)&count]}function next(count){console.log("next",count);return count+1}console.log(shift(-1,0),shift(4.7,1),shift(2**33+5,33));console.log(kept(-1,0),kept(9,2));try{shift(1n,1)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function shift(value,count){return[(value|0)>>>count,value>>>(count|0),(value|0)>>>(count|0)]}function kept(value,count){return[(value|0)>>>next(count),(value|0)>>count,(value|0)&count]}function next(count){return console.log("next",count),count+1}console.log(shift(-1,0),shift(4.7,1),shift(2**33+5,33)),console.log(kept(-1,0),kept(9,2));try{shift(1n,1)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{}}: code

```
function shift(t,n){return[(t|0)>>>n,t>>>(n|0),(t|0)>>>(n|0)]}function kept(t,n){return[(t|0)>>>next(n),(t|0)>>n,(t|0)&n]}function next(t){return console.log("next",t),t+1}console.log(shift(-1,0),shift(4.7,1),shift(2**33+5,33)),console.log(kept(-1,0),kept(9,2));try{shift(1n,1)}catch(t){console.log(t.name)}
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function shift(value,count){return[(value|0)>>>count,value>>>(count|0),(value|0)>>>(count|0)]}function kept(value,count){return[(value|0)>>>next(count),(value|0)>>count,(value|0)&count]}function next(count){return console.log("next",count),count+1}console.log(shift(-1,0),shift(4.7,1),shift(2**33+5,33)),console.log(kept(-1,0),kept(9,2));try{shift(1n,1)}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
// `>>>` converts each side to an integer itself: `(v|0)>>>s` is `v>>>s`
// where the other side runs nothing.
function shift(value, count) {
	return [(value | 0) >>> count, value >>> (count | 0), (value | 0) >>> (count | 0)];
}
// Beside a call, or beside another operator, the `|0` stays.
function kept(value, count) {
	return [(value | 0) >>> next(count), (value | 0) >> count, (value | 0) & count];
}
function next(count) {
	console.log("next", count);
	return count + 1;
}
console.log(shift(-1, 0), shift(4.7, 1), shift(2 ** 33 + 5, 33));
console.log(kept(-1, 0), kept(9, 2));
try {
	shift(1n, 1);
} catch (error) {
	console.log(error.name);
}

```
