## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] return[26,32] string[33,36|34,35]="a" +/-[37,38] ([39,40] string[40,43|41,42]="b" +/-[44,45] name[46,51] +/-[52,53] string[54,57|55,56]="c" )[57,58] ;[58,59] }[60,61] name[62,69] .[69,70] name[70,83] =[84,85] name[86,92] ;[92,93] name[94,101] .[101,102] name[102,105] ([105,106] name[106,112] ==/!=/===/!==[113,116] name[117,124] .[124,125] name[125,138] )[138,139] ;[139,140] name[141,148] .[148,149] name[149,161] =[162,163] function[164,172] ([173,174] name[174,179] )[179,180] {[181,182] return[184,190] string[191,194|192,193]="a" comment[195,211|197,209|195,197]/* +/-[212,213] ([214,215] string[215,218|216,217]="b" +/-[219,220] name[221,226] +/-[227,228] string[229,232|230,231]="c" )[232,233] ;[233,234] }[235,236] ;[236,237] name[238,245] .[245,246] name[246,259] =[260,261] function[262,270] ([271,272] name[272,277] )[277,278] {[279,280] return[282,288] string[289,292|290,291]="a" +/-[293,294] comment[295,312|297,310|295,297]/* ([313,314] string[314,317|315,316]="b" +/-[318,319] name[320,325] +/-[326,327] string[328,331|329,330]="c" )[331,332] ;[332,333] }[334,335] ;[335,336] name[337,344] .[344,345] name[345,357] =[358,359] function[360,368] ([369,370] name[370,375] )[375,376] {[377,378] return[380,386] string[387,390|388,389]="a" +/-[391,392] ([393,394] string[394,397|395,396]="b" +/-[398,399] name[400,405] +/-[406,407] comment[408,424|410,422|408,410]/* string[425,428|426,427]="c" )[428,429] ;[429,430] }[431,432] ;[432,433] name[434,441] .[441,442] name[442,458] =[459,460] function[461,469] ([470,471] name[471,476] )[476,477] {[478,479] return[481,487] string[488,491|489,490]="a" +/-[492,493] comment[494,515|496,513|494,496]/* ([516,517] string[517,520|518,519]="b" +/-[521,522] name[523,528] +/-[529,530] string[531,534|532,533]="c" )[534,535] ;[535,536] }[537,538] ;[538,539] name[540,547] .[547,548] name[548,551] ([551,552] name[554,561] .[561,562] name[562,575] ([575,576] string[576,579|577,578]="X" )[579,580] ,[580,581] name[583,590] .[590,591] name[591,603] ([603,604] string[604,607|605,606]="X" )[607,608] ,[608,609] name[611,618] .[618,619] name[619,632] ([632,633] string[633,636|634,635]="X" )[636,637] ,[637,638] name[640,647] .[647,648] name[648,660] ([660,661] string[661,664|662,663]="X" )[664,665] ,[665,666] name[668,675] .[675,676] name[676,692] ([692,693] string[693,696|694,695]="X" )[696,697] )[698,699] ;[699,700] end=701
```

## parses: tree

```
Program[0,701] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,15] name="format"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,61]
      body: ReturnStatement[26,59]
        argument: BinaryExpression[33,58] operator="+"
          left: Literal[33,36] value="a" raw="\"a\""
          right: BinaryExpression[40,57] operator="+"
            left: BinaryExpression[40,51] operator="+"
              left: Literal[40,43] value="b" raw="\"b\""
              right: Identifier[46,51] name="value"
            right: Literal[54,57] value="c" raw="\"c\""
  body[1]: ExpressionStatement[62,93]
    expression: AssignmentExpression[62,92] operator="="
      left: MemberExpression[62,83]
        object: Identifier[62,69] name="console"
        property: Identifier[70,83] name="checkRotation"
      right: Identifier[86,92] name="format"
  body[2]: ExpressionStatement[94,140]
    expression: CallExpression[94,139]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments: BinaryExpression[106,138] operator="==="
        left: Identifier[106,112] name="format"
        right: MemberExpression[117,138]
          object: Identifier[117,124] name="console"
          property: Identifier[125,138] name="checkRotation"
  body[3]: ExpressionStatement[141,237]
    expression: AssignmentExpression[141,236] operator="="
      left: MemberExpression[141,161]
        object: Identifier[141,148] name="console"
        property: Identifier[149,161] name="rotationLeft"
      right: FunctionExpression[164,236]
        params: Identifier[174,179] name="value"
        body: BlockStatement[181,236]
          body: ReturnStatement[184,234]
            argument: BinaryExpression[191,233] operator="+"
              left: Literal[191,194] value="a" raw="\"a\""
              right: BinaryExpression[215,232] operator="+"
                left: BinaryExpression[215,226] operator="+"
                  left: Literal[215,218] value="b" raw="\"b\""
                  right: Identifier[221,226] name="value"
                right: Literal[229,232] value="c" raw="\"c\""
  body[4]: ExpressionStatement[238,336]
    expression: AssignmentExpression[238,335] operator="="
      left: MemberExpression[238,259]
        object: Identifier[238,245] name="console"
        property: Identifier[246,259] name="rotationFirst"
      right: FunctionExpression[262,335]
        params: Identifier[272,277] name="value"
        body: BlockStatement[279,335]
          body: ReturnStatement[282,333]
            argument: BinaryExpression[289,332] operator="+"
              left: Literal[289,292] value="a" raw="\"a\""
              right: BinaryExpression[314,331] operator="+"
                left: BinaryExpression[314,325] operator="+"
                  left: Literal[314,317] value="b" raw="\"b\""
                  right: Identifier[320,325] name="value"
                right: Literal[328,331] value="c" raw="\"c\""
  body[5]: ExpressionStatement[337,433]
    expression: AssignmentExpression[337,432] operator="="
      left: MemberExpression[337,357]
        object: Identifier[337,344] name="console"
        property: Identifier[345,357] name="rotationTail"
      right: FunctionExpression[360,432]
        params: Identifier[370,375] name="value"
        body: BlockStatement[377,432]
          body: ReturnStatement[380,430]
            argument: BinaryExpression[387,429] operator="+"
              left: Literal[387,390] value="a" raw="\"a\""
              right: BinaryExpression[394,428] operator="+"
                left: BinaryExpression[394,405] operator="+"
                  left: Literal[394,397] value="b" raw="\"b\""
                  right: Identifier[400,405] name="value"
                right: Literal[425,428] value="c" raw="\"c\""
  body[6]: ExpressionStatement[434,539]
    expression: AssignmentExpression[434,538] operator="="
      left: MemberExpression[434,458]
        object: Identifier[434,441] name="console"
        property: Identifier[442,458] name="rotationOrdinary"
      right: FunctionExpression[461,538]
        params: Identifier[471,476] name="value"
        body: BlockStatement[478,538]
          body: ReturnStatement[481,536]
            argument: BinaryExpression[488,535] operator="+"
              left: Literal[488,491] value="a" raw="\"a\""
              right: BinaryExpression[517,534] operator="+"
                left: BinaryExpression[517,528] operator="+"
                  left: Literal[517,520] value="b" raw="\"b\""
                  right: Identifier[523,528] name="value"
                right: Literal[531,534] value="c" raw="\"c\""
  body[7]: ExpressionStatement[540,700]
    expression: CallExpression[540,699]
      callee: MemberExpression[540,551]
        object: Identifier[540,547] name="console"
        property: Identifier[548,551] name="log"
      arguments[0]: CallExpression[554,580]
        callee: MemberExpression[554,575]
          object: Identifier[554,561] name="console"
          property: Identifier[562,575] name="checkRotation"
        arguments: Literal[576,579] value="X" raw="\"X\""
      arguments[1]: CallExpression[583,608]
        callee: MemberExpression[583,603]
          object: Identifier[583,590] name="console"
          property: Identifier[591,603] name="rotationLeft"
        arguments: Literal[604,607] value="X" raw="\"X\""
      arguments[2]: CallExpression[611,637]
        callee: MemberExpression[611,632]
          object: Identifier[611,618] name="console"
          property: Identifier[619,632] name="rotationFirst"
        arguments: Literal[633,636] value="X" raw="\"X\""
      arguments[3]: CallExpression[640,665]
        callee: MemberExpression[640,660]
          object: Identifier[640,647] name="console"
          property: Identifier[648,660] name="rotationTail"
        arguments: Literal[661,664] value="X" raw="\"X\""
      arguments[4]: CallExpression[668,697]
        callee: MemberExpression[668,692]
          object: Identifier[668,675] name="console"
          property: Identifier[676,692] name="rotationOrdinary"
        arguments: Literal[693,696] value="X" raw="\"X\""
```

## prints {"mode":"beautify"}: code

```
function format(value) {
  return "a" + ("b" + value + "c");
}
console.checkRotation = format;
console.log(format === console.checkRotation);
console.rotationLeft = function (value) {
  return "a" + ("b" + value + "c");
};
console.rotationFirst = function (value) {
  return "a" + ("b" + value + "c");
};
console.rotationTail = function (value) {
  return "a" + ("b" + value + "c");
};
console.rotationOrdinary = function (value) {
  return "a" + ("b" + value + "c");
};
console.log(
  console.checkRotation("X"),
  console.rotationLeft("X"),
  console.rotationFirst("X"),
  console.rotationTail("X"),
  console.rotationOrdinary("X")
);
```

## prints {"mode":"minify"}: code

```
function format(value){return"a"+("b"+value+"c")}console.checkRotation=format;console.log(format===console.checkRotation);console.rotationLeft=function(value){return"a"+("b"+value+"c")};console.rotationFirst=function(value){return"a"+("b"+value+"c")};console.rotationTail=function(value){return"a"+("b"+value+"c")};console.rotationOrdinary=function(value){return"a"+("b"+value+"c")};console.log(console.checkRotation("X"),console.rotationLeft("X"),console.rotationFirst("X"),console.rotationTail("X"),console.rotationOrdinary("X"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
function format(value){return"ab"+value+"c"}console.checkRotation=format,console.log(format===console.checkRotation),console.rotationLeft=function(value){return"a"/*! KEEP left */+("b"+value+"c")},console.rotationFirst=function(value){return"a"+(/*! KEEP first */"b"+value+"c")},console.rotationTail=function(value){return"a"+("b"+value+/*! KEEP tail */"c")},console.rotationOrdinary=function(value){return"ab"+value+"c"},console.log(console.checkRotation("X"),console.rotationLeft("X"),console.rotationFirst("X"),console.rotationTail("X"),console.rotationOrdinary("X"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
function o(o){return"ab"+o+"c"}console.checkRotation=o,console.log(o===console.checkRotation),console.rotationLeft=function(o){return"a"/*! KEEP left */+("b"+o+"c")},console.rotationFirst=function(o){return"a"+(/*! KEEP first */"b"+o+"c")},console.rotationTail=function(o){return"a"+("b"+o+/*! KEEP tail */"c")},console.rotationOrdinary=function(o){return"ab"+o+"c"},console.log(console.checkRotation("X"),console.rotationLeft("X"),console.rotationFirst("X"),console.rotationTail("X"),console.rotationOrdinary("X"));
```

## prints {"mode":"copy"}: code

```
function format(value) {
	return "a" + ("b" + value + "c");
}
console.checkRotation = format;
console.log(format === console.checkRotation);
console.rotationLeft = function (value) {
	return "a" /*! KEEP left */ + ("b" + value + "c");
};
console.rotationFirst = function (value) {
	return "a" + /*! KEEP first */ ("b" + value + "c");
};
console.rotationTail = function (value) {
	return "a" + ("b" + value + /*! KEEP tail */ "c");
};
console.rotationOrdinary = function (value) {
	return "a" + /* ordinary prefix */ ("b" + value + "c");
};
console.log(
	console.checkRotation("X"),
	console.rotationLeft("X"),
	console.rotationFirst("X"),
	console.rotationTail("X"),
	console.rotationOrdinary("X")
);

```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":false,"mangle":false,"format":{"comments":"all"}}: code

```
function format(value){return"ab"+value+"c"}console.checkRotation=format,console.log(format===console.checkRotation),console.rotationLeft=function(value){return"a"/*! KEEP left */+("b"+value+"c")},console.rotationFirst=function(value){return"a"+(/*! KEEP first */"b"+value+"c")},console.rotationTail=function(value){return"a"+("b"+value+/*! KEEP tail */"c")},console.rotationOrdinary=function(value){return"a"+(/* ordinary prefix */"b"+value+"c")},console.log(console.checkRotation("X"),console.rotationLeft("X"),console.rotationFirst("X"),console.rotationTail("X"),console.rotationOrdinary("X"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":false,"mangle":true,"format":{"comments":"all"}}: code

```
function format(o){return"ab"+o+"c"}console.checkRotation=format,console.log(format===console.checkRotation),console.rotationLeft=function(o){return"a"/*! KEEP left */+("b"+o+"c")},console.rotationFirst=function(o){return"a"+(/*! KEEP first */"b"+o+"c")},console.rotationTail=function(o){return"a"+("b"+o+/*! KEEP tail */"c")},console.rotationOrdinary=function(o){return"a"+(/* ordinary prefix */"b"+o+"c")},console.log(console.checkRotation("X"),console.rotationLeft("X"),console.rotationFirst("X"),console.rotationTail("X"),console.rotationOrdinary("X"));
```

## prints {"mode":"minify","compress":false,"sourceType":"script","module":false,"mangle":false,"format":{"comments":"all"}}: code

```
function format(value){return"a"+("b"+value+"c")}console.checkRotation=format;console.log(format===console.checkRotation);console.rotationLeft=function(value){return"a"/*! KEEP left */+("b"+value+"c")};console.rotationFirst=function(value){return"a"+(/*! KEEP first */"b"+value+"c")};console.rotationTail=function(value){return"a"+("b"+value+/*! KEEP tail */"c")};console.rotationOrdinary=function(value){return"a"+(/* ordinary prefix */"b"+value+"c")};console.log(console.checkRotation("X"),console.rotationLeft("X"),console.rotationFirst("X"),console.rotationTail("X"),console.rotationOrdinary("X"));
```

## prints {"mode":"minify","compress":false,"sourceType":"script","module":false,"mangle":true,"format":{"comments":"all"}}: code

```
function format(o){return"a"+("b"+o+"c")}console.checkRotation=format;console.log(format===console.checkRotation);console.rotationLeft=function(o){return"a"/*! KEEP left */+("b"+o+"c")};console.rotationFirst=function(o){return"a"+(/*! KEEP first */"b"+o+"c")};console.rotationTail=function(o){return"a"+("b"+o+/*! KEEP tail */"c")};console.rotationOrdinary=function(o){return"a"+(/* ordinary prefix */"b"+o+"c")};console.log(console.checkRotation("X"),console.rotationLeft("X"),console.rotationFirst("X"),console.rotationTail("X"),console.rotationOrdinary("X"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":true,"mangle":true,"format":{"comments":"all"}}: code

```
function o(o){return"ab"+o+"c"}console.checkRotation=o,console.log(o===console.checkRotation),console.rotationLeft=function(o){return"a"/*! KEEP left */+("b"+o+"c")},console.rotationFirst=function(o){return"a"+(/*! KEEP first */"b"+o+"c")},console.rotationTail=function(o){return"a"+("b"+o+/*! KEEP tail */"c")},console.rotationOrdinary=function(o){return"a"+(/* ordinary prefix */"b"+o+"c")},console.log(console.checkRotation("X"),console.rotationLeft("X"),console.rotationFirst("X"),console.rotationTail("X"),console.rotationOrdinary("X"));
```

## prints {"mode":"minify","compress":false,"sourceType":"module","module":true,"mangle":true,"format":{"comments":"all"}}: code

```
function o(o){return"a"+("b"+o+"c")}console.checkRotation=o;console.log(o===console.checkRotation);console.rotationLeft=function(o){return"a"/*! KEEP left */+("b"+o+"c")};console.rotationFirst=function(o){return"a"+(/*! KEEP first */"b"+o+"c")};console.rotationTail=function(o){return"a"+("b"+o+/*! KEEP tail */"c")};console.rotationOrdinary=function(o){return"a"+(/* ordinary prefix */"b"+o+"c")};console.log(console.checkRotation("X"),console.rotationLeft("X"),console.rotationFirst("X"),console.rotationTail("X"),console.rotationOrdinary("X"));
```
