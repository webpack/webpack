## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] return[19,25] ([26,27] comment[28,38|30,38|28,30]// name[43,44] ,[44,45] name[46,47] )[50,51] ;[51,52] return[55,61] ([62,63] comment[68,78|70,78|68,70]// name[83,84] ,[84,85] name[86,87] )[90,91] ;[91,92] return[95,101] comment[102,114|104,112|102,104]/* ([115,116] name[121,122] ,[122,123] name[124,125] )[128,129] ;[129,130] return[133,139] ([140,141] comment[141,153|143,151|141,143]/* name[158,159] ,[159,160] name[161,162] )[165,166] ;[166,167] return[170,176] ([177,178] comment[183,195|185,193|183,185]/* name[200,201] ,[201,202] name[203,204] )[207,208] ;[208,209] return[213,219] ([220,221] comment[222,232|224,232|222,224]// name[237,238] =[239,240] name[241,242] )[245,246] ;[246,247] return[250,256] ([257,258] comment[263,273|265,273|263,265]// name[278,279] =[280,281] name[282,283] )[286,287] ;[287,288] throw[292,297] ([298,299] comment[304,314|306,314|304,306]// name[319,320] ,[320,321] name[322,323] )[326,327] ;[327,328] throw[332,337] ([338,339] comment[344,354|346,354|344,346]// name[359,360] =[361,362] name[363,364] )[367,368] ;[368,369] }[370,371] comment[373,381|375,381|373,375]// function[382,390] name[391,419] ([419,420] )[420,421] {[422,423] return[426,432] !/~[433,434] !/~[434,435] ([435,436] comment[441,463|443,463|441,443]// name[468,473] ==/!=/===/!==[474,476] null[477,481] &&[482,484] ([485,486] name[486,491] .[491,492] name[492,495] &&[496,498] name[499,504] .[504,505] name[505,508] .[508,509] name[509,512] ==/!=/===/!==[513,516] string[517,524|518,523]="bloop" )[524,525] &&[526,528] comment[533,556|535,556|533,535]// ([561,562] name[562,567] .[567,568] name[568,571] &&[572,574] name[575,580] .[580,581] name[581,584] .[584,585] name[585,588] ==/!=/===/!==[589,592] string[593,600|594,599]="bleep" )[600,601] )[604,605] ;[605,606] return[610,616] name[617,624] ([624,625] comment[630,652|632,652|630,632]// name[657,662] ==/!=/===/!==[663,665] null[666,670] &&[671,673] ([674,675] name[675,680] .[680,681] name[681,684] &&[685,687] name[688,693] .[693,694] name[694,697] .[697,698] name[698,701] ==/!=/===/!==[702,705] string[706,713|707,712]="bloop" )[713,714] &&[715,717] comment[722,745|724,745|722,724]// ([750,751] name[751,756] .[756,757] name[757,760] &&[761,763] name[764,769] .[769,770] name[770,773] .[773,774] name[774,777] ==/!=/===/!==[778,781] string[782,789|783,788]="bleep" )[789,790] )[793,794] ;[794,795] return[799,805] name[806,809] ([809,810] comment[815,837|817,837|815,817]// name[842,847] ==/!=/===/!==[848,850] null[851,855] &&[856,858] ([859,860] name[860,865] .[865,866] name[866,869] &&[870,872] name[873,878] .[878,879] name[879,882] .[882,883] name[883,886] ==/!=/===/!==[887,890] string[891,898|892,897]="bloop" )[898,899] &&[900,902] comment[907,930|909,930|907,909]// ([935,936] name[936,941] .[941,942] name[942,945] &&[946,948] name[949,954] .[954,955] name[955,958] .[958,959] name[959,962] ==/!=/===/!==[963,966] string[967,974|968,973]="bleep" )[974,975] )[978,979] ;[979,980] }[981,982] end=983
```

## parses: tree

```
Program[0,983] sourceType="module"
  body[0]: FunctionDeclaration[0,371]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,371]
      body[0]: ReturnStatement[19,52]
        argument: SequenceExpression[43,47]
          expressions[0]: Identifier[43,44] name="a"
          expressions[1]: Identifier[46,47] name="b"
      body[1]: ReturnStatement[55,92]
        argument: SequenceExpression[83,87]
          expressions[0]: Identifier[83,84] name="a"
          expressions[1]: Identifier[86,87] name="b"
      body[2]: ReturnStatement[95,130]
        argument: SequenceExpression[121,125]
          expressions[0]: Identifier[121,122] name="a"
          expressions[1]: Identifier[124,125] name="b"
      body[3]: ReturnStatement[133,167]
        argument: SequenceExpression[158,162]
          expressions[0]: Identifier[158,159] name="a"
          expressions[1]: Identifier[161,162] name="b"
      body[4]: ReturnStatement[170,209]
        argument: SequenceExpression[200,204]
          expressions[0]: Identifier[200,201] name="a"
          expressions[1]: Identifier[203,204] name="b"
      body[5]: ReturnStatement[213,247]
        argument: AssignmentExpression[237,242] operator="="
          left: Identifier[237,238] name="a"
          right: Identifier[241,242] name="b"
      body[6]: ReturnStatement[250,288]
        argument: AssignmentExpression[278,283] operator="="
          left: Identifier[278,279] name="a"
          right: Identifier[282,283] name="b"
      body[7]: ThrowStatement[292,328]
        argument: SequenceExpression[319,323]
          expressions[0]: Identifier[319,320] name="a"
          expressions[1]: Identifier[322,323] name="b"
      body[8]: ThrowStatement[332,369]
        argument: AssignmentExpression[359,364] operator="="
          left: Identifier[359,360] name="a"
          right: Identifier[363,364] name="b"
  body[1]: FunctionDeclaration[382,982]
    id: Identifier[391,419] name="transitionedFromBleepToBloop"
    body: BlockStatement[422,982]
      body[0]: ReturnStatement[426,606]
        argument: UnaryExpression[433,605] prefix operator="!"
          argument: UnaryExpression[434,605] prefix operator="!"
            argument: LogicalExpression[468,601] operator="&&"
              left: LogicalExpression[468,525] operator="&&"
                left: BinaryExpression[468,481] operator="!="
                  left: Identifier[468,473] name="thing"
                  right: Literal[477,481] raw="null"
                right: LogicalExpression[486,524] operator="&&"
                  left: MemberExpression[486,495]
                    object: Identifier[486,491] name="thing"
                    property: Identifier[492,495] name="foo"
                  right: BinaryExpression[499,524] operator="==="
                    left: MemberExpression[499,512]
                      object: MemberExpression[499,508]
                        object: Identifier[499,504] name="thing"
                        property: Identifier[505,508] name="foo"
                      property: Identifier[509,512] name="bar"
                    right: Literal[517,524] value="bloop" raw="'bloop'"
              right: LogicalExpression[562,600] operator="&&"
                left: MemberExpression[562,571]
                  object: Identifier[562,567] name="thing"
                  property: Identifier[568,571] name="foo"
                right: BinaryExpression[575,600] operator="==="
                  left: MemberExpression[575,588]
                    object: MemberExpression[575,584]
                      object: Identifier[575,580] name="thing"
                      property: Identifier[581,584] name="foo"
                    property: Identifier[585,588] name="bar"
                  right: Literal[593,600] value="bleep" raw="'bleep'"
      body[1]: ReturnStatement[610,795]
        argument: CallExpression[617,794]
          callee: Identifier[617,624] name="Boolean"
          arguments: LogicalExpression[657,790] operator="&&"
            left: LogicalExpression[657,714] operator="&&"
              left: BinaryExpression[657,670] operator="!="
                left: Identifier[657,662] name="thing"
                right: Literal[666,670] raw="null"
              right: LogicalExpression[675,713] operator="&&"
                left: MemberExpression[675,684]
                  object: Identifier[675,680] name="thing"
                  property: Identifier[681,684] name="foo"
                right: BinaryExpression[688,713] operator="==="
                  left: MemberExpression[688,701]
                    object: MemberExpression[688,697]
                      object: Identifier[688,693] name="thing"
                      property: Identifier[694,697] name="foo"
                    property: Identifier[698,701] name="bar"
                  right: Literal[706,713] value="bloop" raw="'bloop'"
            right: LogicalExpression[751,789] operator="&&"
              left: MemberExpression[751,760]
                object: Identifier[751,756] name="thing"
                property: Identifier[757,760] name="foo"
              right: BinaryExpression[764,789] operator="==="
                left: MemberExpression[764,777]
                  object: MemberExpression[764,773]
                    object: Identifier[764,769] name="thing"
                    property: Identifier[770,773] name="foo"
                  property: Identifier[774,777] name="bar"
                right: Literal[782,789] value="bleep" raw="'bleep'"
      body[2]: ReturnStatement[799,980]
        argument: CallExpression[806,979]
          callee: Identifier[806,809] name="foo"
          arguments: LogicalExpression[842,975] operator="&&"
            left: LogicalExpression[842,899] operator="&&"
              left: BinaryExpression[842,855] operator="!="
                left: Identifier[842,847] name="thing"
                right: Literal[851,855] raw="null"
              right: LogicalExpression[860,898] operator="&&"
                left: MemberExpression[860,869]
                  object: Identifier[860,865] name="thing"
                  property: Identifier[866,869] name="foo"
                right: BinaryExpression[873,898] operator="==="
                  left: MemberExpression[873,886]
                    object: MemberExpression[873,882]
                      object: Identifier[873,878] name="thing"
                      property: Identifier[879,882] name="foo"
                    property: Identifier[883,886] name="bar"
                  right: Literal[891,898] value="bloop" raw="'bloop'"
            right: LogicalExpression[936,974] operator="&&"
              left: MemberExpression[936,945]
                object: Identifier[936,941] name="thing"
                property: Identifier[942,945] name="foo"
              right: BinaryExpression[949,974] operator="==="
                left: MemberExpression[949,962]
                  object: MemberExpression[949,958]
                    object: Identifier[949,954] name="thing"
                    property: Identifier[955,958] name="foo"
                  property: Identifier[959,962] name="bar"
                right: Literal[967,974] value="bleep" raw="'bleep'"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  return a, b;
  return a, b;
  return a, b;
  return a, b;
  return a, b;

  return a = b;
  return a = b;

  throw a, b;

  throw a = b;
}
function transitionedFromBleepToBloop() {
  return !!(
      thing != null && (thing.foo && thing.foo.bar === "bloop") && (
        thing.foo && thing.foo.bar === "bleep"
      )
    );

  return Boolean(
    thing != null && (thing.foo && thing.foo.bar === "bloop") &&
      (thing.foo && thing.foo.bar === "bleep")
  );

  return foo(
    thing != null && (thing.foo && thing.foo.bar === "bloop") &&
      (thing.foo && thing.foo.bar === "bleep")
  );
}
```

## prints {"mode":"minify"}: code

```
function foo(){return a,b;return a,b;return a,b;return a,b;return a,b;return a=b;return a=b;throw a,b;throw a=b}function transitionedFromBleepToBloop(){return!!(thing!=null&&(thing.foo&&thing.foo.bar==="bloop")&&(thing.foo&&thing.foo.bar==="bleep"));return Boolean(thing!=null&&(thing.foo&&thing.foo.bar==="bloop")&&(thing.foo&&thing.foo.bar==="bleep"));return foo(thing!=null&&(thing.foo&&thing.foo.bar==="bloop")&&(thing.foo&&thing.foo.bar==="bleep"))}
```

## prints {"mode":"copy"}: code

```
function foo() {
  return ( // Comment
    a, b
  );
  return (
    // Comment
    a, b
  );
  return /* Comment*/ (
    a, b
  );
  return (/* Comment*/
    a, b
  );
  return (
    /* Comment*/
    a, b
  );

  return ( // Comment
    a = b
  );
  return (
    // Comment
    a = b
  );

  throw (
    // Comment
    a, b
  );

  throw (
    // Comment
    a = b
  );
}

// #4032
function transitionedFromBleepToBloop() {
  return !!(
    // Start with a bloop.
    thing != null && (thing.foo && thing.foo.bar === 'bloop') &&
    // End up with a bleep.
    (thing.foo && thing.foo.bar === 'bleep')
  );

  return Boolean(
    // Start with a bloop.
    thing != null && (thing.foo && thing.foo.bar === 'bloop') &&
    // End up with a bleep.
    (thing.foo && thing.foo.bar === 'bleep')
  );

  return foo(
    // Start with a bloop.
    thing != null && (thing.foo && thing.foo.bar === 'bloop') &&
    // End up with a bleep.
    (thing.foo && thing.foo.bar === 'bleep')
  );
}

```
