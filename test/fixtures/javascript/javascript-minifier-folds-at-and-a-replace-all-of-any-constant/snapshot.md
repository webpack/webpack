## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,17|13,16]="abc" .[17,18] name[18,20] ([20,21] num[21,22] )[22,23] ,[23,24] string[25,30|26,29]="abc" .[30,31] name[31,33] ([33,34] +/-[34,35] num[35,36] )[36,37] ,[37,38] string[39,44|40,43]="abc" .[44,45] name[45,47] ([47,48] num[48,51] )[51,52] ,[52,53] string[54,59|55,58]="abc" .[59,60] name[60,62] ([62,63] string[63,66|64,65]="2" )[66,67] ,[67,68] string[69,74|70,73]="abc" .[74,75] name[75,77] ([77,78] )[78,79] )[79,80] ;[80,81] name[82,89] .[89,90] name[90,93] ([93,94] string[94,99|95,98]="abc" .[99,100] name[100,102] ([102,103] num[103,104] )[104,105] ,[105,106] string[107,112|108,111]="abc" .[112,113] name[113,115] ([115,116] +/-[116,117] num[117,118] )[118,119] ,[119,120] string[121,126|122,125]="abc" .[126,127] name[127,129] ([129,130] name[130,133] )[133,134] )[134,135] ;[135,136] name[137,144] .[144,145] name[145,148] ([148,149] string[149,155|150,154]="a1b1" .[155,156] name[156,166] ([166,167] num[167,168] ,[168,169] num[170,171] )[171,172] ,[172,173] string[174,186|175,185]="undefined!" .[186,187] name[187,197] ([197,198] name[198,207] ,[207,208] null[209,213] )[213,214] )[214,215] ;[215,216] name[217,224] .[224,225] name[225,228] ([228,229] string[229,234|230,233]="aaa" .[234,235] name[235,245] ([245,246] string[246,249|247,248]="a" ,[249,250] string[251,256|252,255]="$&b" )[256,257] ,[257,258] string[259,264|260,263]="aaa" .[264,265] name[265,275] ([275,276] string[276,278|277,277]="" ,[278,279] string[280,283|281,282]="-" )[283,284] )[284,285] ;[285,286] name[287,294] .[294,295] name[295,298] ([298,299] typeof[299,305] string[306,313|307,312]="a b c" .[313,314] name[314,324] ([324,325] string[325,328|326,327]=" " ,[328,329] string[330,348|331,347]="a long separator" )[348,349] )[349,350] ;[350,351] name[352,359] .[359,360] name[360,363] ([363,364] !/~[364,365] string[365,372|366,371]="a b c" .[372,373] name[373,383] ([383,384] string[384,387|385,386]=" " ,[387,388] string[389,407|390,406]="a long separator" )[407,408] )[408,409] ;[409,410] name[411,418] .[418,419] name[419,422] ([422,423] string[423,428|424,427]="a b" .[428,429] name[429,439] ([439,440] string[440,443|441,442]=" " ,[443,444] string[445,463|446,462]="a long separator" )[463,464] ==/!=/===/!==[465,468] string[469,489|470,488]="aa long separatorb" )[489,490] ;[490,491] comment[492,536|494,536|492,494]// name[537,544] .[544,545] name[545,548] ([548,549] string[549,554|550,553]="aaa" .[554,555] name[555,565] ([565,566] string[566,569|567,568]="a" ,[569,570] ([571,572] )[572,573] =>[574,576] string[577,580|578,579]="c" )[580,581] ,[581,582] string[583,588|584,587]="aaa" .[588,589] name[589,599] ([599,600] regexp[600,604|601,602|603,604]=/a/g ,[604,605] string[606,609|607,608]="d" )[609,610] )[610,611] ;[611,612] name[613,620] .[620,621] name[621,624] ([624,625] string[625,630|626,629]="abc" .[630,631] name[631,633] ([633,634] {[634,635] name[636,643] :[643,644] ([645,646] )[646,647] =>[648,650] num[651,652] }[653,654] )[654,655] )[655,656] ;[656,657] end=658
```

## parses: tree

```
Program[0,658] sourceType="module"
  body[0]: ExpressionStatement[0,81]
    expression: CallExpression[0,80]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,23]
        callee: MemberExpression[12,20]
          object: Literal[12,17] value="abc" raw="\"abc\""
          property: Identifier[18,20] name="at"
        arguments: Literal[21,22] value=0 raw="0"
      arguments[1]: CallExpression[25,37]
        callee: MemberExpression[25,33]
          object: Literal[25,30] value="abc" raw="\"abc\""
          property: Identifier[31,33] name="at"
        arguments: UnaryExpression[34,36] prefix operator="-"
          argument: Literal[35,36] value=1 raw="1"
      arguments[2]: CallExpression[39,52]
        callee: MemberExpression[39,47]
          object: Literal[39,44] value="abc" raw="\"abc\""
          property: Identifier[45,47] name="at"
        arguments: Literal[48,51] value=1.5 raw="1.5"
      arguments[3]: CallExpression[54,67]
        callee: MemberExpression[54,62]
          object: Literal[54,59] value="abc" raw="\"abc\""
          property: Identifier[60,62] name="at"
        arguments: Literal[63,66] value="2" raw="\"2\""
      arguments[4]: CallExpression[69,79]
        callee: MemberExpression[69,77]
          object: Literal[69,74] value="abc" raw="\"abc\""
          property: Identifier[75,77] name="at"
  body[1]: ExpressionStatement[82,136]
    expression: CallExpression[82,135]
      callee: MemberExpression[82,93]
        object: Identifier[82,89] name="console"
        property: Identifier[90,93] name="log"
      arguments[0]: CallExpression[94,105]
        callee: MemberExpression[94,102]
          object: Literal[94,99] value="abc" raw="\"abc\""
          property: Identifier[100,102] name="at"
        arguments: Literal[103,104] value=3 raw="3"
      arguments[1]: CallExpression[107,119]
        callee: MemberExpression[107,115]
          object: Literal[107,112] value="abc" raw="\"abc\""
          property: Identifier[113,115] name="at"
        arguments: UnaryExpression[116,118] prefix operator="-"
          argument: Literal[117,118] value=4 raw="4"
      arguments[2]: CallExpression[121,134]
        callee: MemberExpression[121,129]
          object: Literal[121,126] value="abc" raw="\"abc\""
          property: Identifier[127,129] name="at"
        arguments: Identifier[130,133] name="NaN"
  body[2]: ExpressionStatement[137,216]
    expression: CallExpression[137,215]
      callee: MemberExpression[137,148]
        object: Identifier[137,144] name="console"
        property: Identifier[145,148] name="log"
      arguments[0]: CallExpression[149,172]
        callee: MemberExpression[149,166]
          object: Literal[149,155] value="a1b1" raw="\"a1b1\""
          property: Identifier[156,166] name="replaceAll"
        arguments[0]: Literal[167,168] value=1 raw="1"
        arguments[1]: Literal[170,171] value=2 raw="2"
      arguments[1]: CallExpression[174,214]
        callee: MemberExpression[174,197]
          object: Literal[174,186] value="undefined!" raw="\"undefined!\""
          property: Identifier[187,197] name="replaceAll"
        arguments[0]: Identifier[198,207] name="undefined"
        arguments[1]: Literal[209,213] raw="null"
  body[3]: ExpressionStatement[217,286]
    expression: CallExpression[217,285]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments[0]: CallExpression[229,257]
        callee: MemberExpression[229,245]
          object: Literal[229,234] value="aaa" raw="\"aaa\""
          property: Identifier[235,245] name="replaceAll"
        arguments[0]: Literal[246,249] value="a" raw="\"a\""
        arguments[1]: Literal[251,256] value="$&b" raw="\"$&b\""
      arguments[1]: CallExpression[259,284]
        callee: MemberExpression[259,275]
          object: Literal[259,264] value="aaa" raw="\"aaa\""
          property: Identifier[265,275] name="replaceAll"
        arguments[0]: Literal[276,278] raw="\"\""
        arguments[1]: Literal[280,283] value="-" raw="\"-\""
  body[4]: ExpressionStatement[287,351]
    expression: CallExpression[287,350]
      callee: MemberExpression[287,298]
        object: Identifier[287,294] name="console"
        property: Identifier[295,298] name="log"
      arguments: UnaryExpression[299,349] prefix operator="typeof"
        argument: CallExpression[306,349]
          callee: MemberExpression[306,324]
            object: Literal[306,313] value="a b c" raw="\"a b c\""
            property: Identifier[314,324] name="replaceAll"
          arguments[0]: Literal[325,328] value=" " raw="\" \""
          arguments[1]: Literal[330,348] value="a long separator" raw="\"a long separator\""
  body[5]: ExpressionStatement[352,410]
    expression: CallExpression[352,409]
      callee: MemberExpression[352,363]
        object: Identifier[352,359] name="console"
        property: Identifier[360,363] name="log"
      arguments: UnaryExpression[364,408] prefix operator="!"
        argument: CallExpression[365,408]
          callee: MemberExpression[365,383]
            object: Literal[365,372] value="a b c" raw="\"a b c\""
            property: Identifier[373,383] name="replaceAll"
          arguments[0]: Literal[384,387] value=" " raw="\" \""
          arguments[1]: Literal[389,407] value="a long separator" raw="\"a long separator\""
  body[6]: ExpressionStatement[411,491]
    expression: CallExpression[411,490]
      callee: MemberExpression[411,422]
        object: Identifier[411,418] name="console"
        property: Identifier[419,422] name="log"
      arguments: BinaryExpression[423,489] operator="==="
        left: CallExpression[423,464]
          callee: MemberExpression[423,439]
            object: Literal[423,428] value="a b" raw="\"a b\""
            property: Identifier[429,439] name="replaceAll"
          arguments[0]: Literal[440,443] value=" " raw="\" \""
          arguments[1]: Literal[445,463] value="a long separator" raw="\"a long separator\""
        right: Literal[469,489] value="aa long separatorb" raw="\"aa long separatorb\""
  body[7]: ExpressionStatement[537,612]
    expression: CallExpression[537,611]
      callee: MemberExpression[537,548]
        object: Identifier[537,544] name="console"
        property: Identifier[545,548] name="log"
      arguments[0]: CallExpression[549,581]
        callee: MemberExpression[549,565]
          object: Literal[549,554] value="aaa" raw="\"aaa\""
          property: Identifier[555,565] name="replaceAll"
        arguments[0]: Literal[566,569] value="a" raw="\"a\""
        arguments[1]: ArrowFunctionExpression[571,580] expression
          body: Literal[577,580] value="c" raw="\"c\""
      arguments[1]: CallExpression[583,610]
        callee: MemberExpression[583,599]
          object: Literal[583,588] value="aaa" raw="\"aaa\""
          property: Identifier[589,599] name="replaceAll"
        arguments[0]: Literal[600,604] raw="/a/g"
        arguments[1]: Literal[606,609] value="d" raw="\"d\""
  body[8]: ExpressionStatement[613,657]
    expression: CallExpression[613,656]
      callee: MemberExpression[613,624]
        object: Identifier[613,620] name="console"
        property: Identifier[621,624] name="log"
      arguments: CallExpression[625,655]
        callee: MemberExpression[625,633]
          object: Literal[625,630] value="abc" raw="\"abc\""
          property: Identifier[631,633] name="at"
        arguments: ObjectExpression[634,654]
          properties: Property[636,652] kind="init"
            key: Identifier[636,643] name="valueOf"
            value: ArrowFunctionExpression[645,652] expression
              body: Literal[651,652] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(
  "abc".at(0),
  "abc".at(-1),
  "abc".at(1.5),
  "abc".at("2"),
  "abc".at()
);
console.log("abc".at(3), "abc".at(-4), "abc".at(NaN));
console.log("a1b1".replaceAll(1, 2), "undefined!".replaceAll(undefined, null));
console.log("aaa".replaceAll("a", "$&b"), "aaa".replaceAll("", "-"));
console.log(typeof "a b c".replaceAll(" ", "a long separator"));
console.log(!"a b c".replaceAll(" ", "a long separator"));
console.log("a b".replaceAll(" ", "a long separator") === "aa long separatorb");
console.log("aaa".replaceAll("a", () => "c"), "aaa".replaceAll(/a/g, "d"));
console.log("abc".at({ valueOf: () => 1 }));
```

## prints {"mode":"minify"}: code

```
console.log("abc".at(0),"abc".at(-1),"abc".at(1.5),"abc".at("2"),"abc".at());console.log("abc".at(3),"abc".at(-4),"abc".at(NaN));console.log("a1b1".replaceAll(1,2),"undefined!".replaceAll(undefined,null));console.log("aaa".replaceAll("a","$&b"),"aaa".replaceAll("","-"));console.log(typeof"a b c".replaceAll(" ","a long separator"));console.log(!"a b c".replaceAll(" ","a long separator"));console.log("a b".replaceAll(" ","a long separator")==="aa long separatorb");console.log("aaa".replaceAll("a",()=>"c"),"aaa".replaceAll(/a/g,"d"));console.log("abc".at({valueOf:()=>1}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("a","c","b","c","a");console.log(void 0,void 0,"a");console.log("a2b2","null!");console.log("ababab","-a-a-a-");console.log("string");console.log(!1);console.log(!0);console.log("aaa".replaceAll("a",()=>"c"),"aaa".replaceAll(/a/g,"d"));console.log("abc".at({valueOf:()=>1}));
```

## prints {"mode":"minify","ecma":2022,"compress":{"passes":2},"mangle":true}: code

```
console.log(`a`,`c`,`b`,`c`,`a`);console.log(void 0,void 0,`a`);console.log(`a2b2`,`null!`);console.log(`ababab`,`-a-a-a-`);console.log(`string`);console.log(!1);console.log(!0);console.log(`aaa`.replaceAll(`a`,()=>`c`),`aaa`.replaceAll(/a/g,`d`));console.log(`abc`.at({valueOf:()=>1}));
```

## prints {"mode":"copy"}: code

```
console.log("abc".at(0), "abc".at(-1), "abc".at(1.5), "abc".at("2"), "abc".at());
console.log("abc".at(3), "abc".at(-4), "abc".at(NaN));
console.log("a1b1".replaceAll(1, 2), "undefined!".replaceAll(undefined, null));
console.log("aaa".replaceAll("a", "$&b"), "aaa".replaceAll("", "-"));
console.log(typeof "a b c".replaceAll(" ", "a long separator"));
console.log(!"a b c".replaceAll(" ", "a long separator"));
console.log("a b".replaceAll(" ", "a long separator") === "aa long separatorb");
// A function or an expression may run code.
console.log("aaa".replaceAll("a", () => "c"), "aaa".replaceAll(/a/g, "d"));
console.log("abc".at({ valueOf: () => 1 }));

```
