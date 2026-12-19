## tokenizes: tokens

```
function[0,8] name[9,21] ([21,22] name[22,27] )[27,28] {[29,30] this[35,39] .[39,40] name[40,45] =[46,47] name[48,53] ;[53,54] }[55,56] name[58,61] .[61,62] name[62,74] =[75,76] name[77,89] ;[89,90] name[91,94] .[94,95] name[95,107] =[108,109] new[110,113] name[114,126] ([126,127] name[132,138] ([138,139] string[139,154|140,153]="function-used" )[154,155] ,[155,156] num[161,162] ,[162,163] name[168,174] ([174,175] string[175,193|176,192]="function-extra-a" )[193,194] ,[194,195] num[200,201] ,[201,202] name[207,213] ([213,214] string[214,232|215,231]="function-extra-b" )[232,233] )[234,235] ;[235,236] class[238,243] name[244,253] {[254,255] name[260,271] ([271,272] name[272,277] )[277,278] {[279,280] this[289,293] .[293,294] name[294,299] =[300,301] name[302,307] ;[307,308] }[313,314] }[315,316] name[318,321] .[321,322] name[322,331] =[332,333] name[334,343] ;[343,344] name[345,348] .[348,349] name[349,358] =[359,360] new[361,364] name[365,374] ([374,375] name[380,386] ([386,387] string[387,399|388,398]="class-used" )[399,400] ,[400,401] num[406,407] ,[407,408] name[413,419] ([419,420] string[420,435|421,434]="class-extra-a" )[435,436] ,[436,437] num[442,443] ,[443,444] name[449,455] ([455,456] string[456,471|457,470]="class-extra-b" )[471,472] )[473,474] ;[474,475] function[477,485] name[486,490] ([490,491] )[491,492] {[493,494] this[499,503] .[503,504] name[504,508] =[509,510] string[511,517|512,516]="zero" ;[517,518] }[519,520] name[522,525] .[525,526] name[526,530] =[531,532] name[533,537] ;[537,538] name[539,542] .[542,543] name[543,551] =[552,553] new[554,557] name[558,562] ([562,563] num[563,564] ,[564,565] ([566,567] num[567,568] ,[568,569] name[570,576] ([576,577] string[577,587|578,586]="sequence" )[587,588] )[588,589] ,[589,590] num[591,592] )[592,593] ;[593,594] name[595,598] .[598,599] name[599,610] =[611,612] new[613,616] name[617,621] ([621,622] num[622,623] ,[623,624] name[625,634] ?[635,636] name[637,643] ([643,644] string[644,649|645,648]="yes" )[649,650] :[651,652] num[653,654] ,[654,655] num[656,657] )[657,658] ;[658,659] end=660
```

## parses: tree

```
Program[0,660] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,21] name="FunctionCtor"
    params: Identifier[22,27] name="value"
    body: BlockStatement[29,56]
      body: ExpressionStatement[35,54]
        expression: AssignmentExpression[35,53] operator="="
          left: MemberExpression[35,45]
            object: ThisExpression[35,39]
            property: Identifier[40,45] name="value"
          right: Identifier[48,53] name="value"
  body[1]: ExpressionStatement[58,90]
    expression: AssignmentExpression[58,89] operator="="
      left: MemberExpression[58,74]
        object: Identifier[58,61] name="out"
        property: Identifier[62,74] name="FunctionCtor"
      right: Identifier[77,89] name="FunctionCtor"
  body[2]: ExpressionStatement[91,236]
    expression: AssignmentExpression[91,235] operator="="
      left: MemberExpression[91,107]
        object: Identifier[91,94] name="out"
        property: Identifier[95,107] name="functionCtor"
      right: NewExpression[110,235]
        callee: Identifier[114,126] name="FunctionCtor"
        arguments[0]: CallExpression[132,155]
          callee: Identifier[132,138] name="effect"
          arguments: Literal[139,154] value="function-used" raw="\"function-used\""
        arguments[1]: Literal[161,162] value=1 raw="1"
        arguments[2]: CallExpression[168,194]
          callee: Identifier[168,174] name="effect"
          arguments: Literal[175,193] value="function-extra-a" raw="\"function-extra-a\""
        arguments[3]: Literal[200,201] value=2 raw="2"
        arguments[4]: CallExpression[207,233]
          callee: Identifier[207,213] name="effect"
          arguments: Literal[214,232] value="function-extra-b" raw="\"function-extra-b\""
  body[3]: ClassDeclaration[238,316]
    id: Identifier[244,253] name="ClassCtor"
    body: ClassBody[254,316]
      body: MethodDefinition[260,314] kind="constructor"
        key: Identifier[260,271] name="constructor"
        value: FunctionExpression[271,314]
          params: Identifier[272,277] name="value"
          body: BlockStatement[279,314]
            body: ExpressionStatement[289,308]
              expression: AssignmentExpression[289,307] operator="="
                left: MemberExpression[289,299]
                  object: ThisExpression[289,293]
                  property: Identifier[294,299] name="value"
                right: Identifier[302,307] name="value"
  body[4]: ExpressionStatement[318,344]
    expression: AssignmentExpression[318,343] operator="="
      left: MemberExpression[318,331]
        object: Identifier[318,321] name="out"
        property: Identifier[322,331] name="ClassCtor"
      right: Identifier[334,343] name="ClassCtor"
  body[5]: ExpressionStatement[345,475]
    expression: AssignmentExpression[345,474] operator="="
      left: MemberExpression[345,358]
        object: Identifier[345,348] name="out"
        property: Identifier[349,358] name="classCtor"
      right: NewExpression[361,474]
        callee: Identifier[365,374] name="ClassCtor"
        arguments[0]: CallExpression[380,400]
          callee: Identifier[380,386] name="effect"
          arguments: Literal[387,399] value="class-used" raw="\"class-used\""
        arguments[1]: Literal[406,407] value=1 raw="1"
        arguments[2]: CallExpression[413,436]
          callee: Identifier[413,419] name="effect"
          arguments: Literal[420,435] value="class-extra-a" raw="\"class-extra-a\""
        arguments[3]: Literal[442,443] value=2 raw="2"
        arguments[4]: CallExpression[449,472]
          callee: Identifier[449,455] name="effect"
          arguments: Literal[456,471] value="class-extra-b" raw="\"class-extra-b\""
  body[6]: FunctionDeclaration[477,520]
    id: Identifier[486,490] name="Zero"
    body: BlockStatement[493,520]
      body: ExpressionStatement[499,518]
        expression: AssignmentExpression[499,517] operator="="
          left: MemberExpression[499,508]
            object: ThisExpression[499,503]
            property: Identifier[504,508] name="kind"
          right: Literal[511,517] value="zero" raw="\"zero\""
  body[7]: ExpressionStatement[522,538]
    expression: AssignmentExpression[522,537] operator="="
      left: MemberExpression[522,530]
        object: Identifier[522,525] name="out"
        property: Identifier[526,530] name="Zero"
      right: Identifier[533,537] name="Zero"
  body[8]: ExpressionStatement[539,594]
    expression: AssignmentExpression[539,593] operator="="
      left: MemberExpression[539,551]
        object: Identifier[539,542] name="out"
        property: Identifier[543,551] name="sequence"
      right: NewExpression[554,593]
        callee: Identifier[558,562] name="Zero"
        arguments[0]: Literal[563,564] value=1 raw="1"
        arguments[1]: SequenceExpression[567,588]
          expressions[0]: Literal[567,568] value=2 raw="2"
          expressions[1]: CallExpression[570,588]
            callee: Identifier[570,576] name="effect"
            arguments: Literal[577,587] value="sequence" raw="\"sequence\""
        arguments[2]: Literal[591,592] value=3 raw="3"
  body[9]: ExpressionStatement[595,659]
    expression: AssignmentExpression[595,658] operator="="
      left: MemberExpression[595,610]
        object: Identifier[595,598] name="out"
        property: Identifier[599,610] name="conditional"
      right: NewExpression[613,658]
        callee: Identifier[617,621] name="Zero"
        arguments[0]: Literal[622,623] value=1 raw="1"
        arguments[1]: ConditionalExpression[625,654]
          test: Identifier[625,634] name="condition"
          consequent: CallExpression[637,650]
            callee: Identifier[637,643] name="effect"
            arguments: Literal[644,649] value="yes" raw="\"yes\""
          alternate: Literal[653,654] value=2 raw="2"
        arguments[2]: Literal[656,657] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function FunctionCtor(value) {
  this.value = value;
}

out.FunctionCtor = FunctionCtor;
out.functionCtor =
  new FunctionCtor(
    effect("function-used"),
    1,
    effect("function-extra-a"),
    2,
    effect("function-extra-b")
  );

class ClassCtor {
  constructor(value) {
    this.value = value;
  }
}

out.ClassCtor = ClassCtor;
out.classCtor =
  new ClassCtor(
    effect("class-used"),
    1,
    effect("class-extra-a"),
    2,
    effect("class-extra-b")
  );

function Zero() {
  this.kind = "zero";
}

out.Zero = Zero;
out.sequence = new Zero(1, (2, effect("sequence")), 3);
out.conditional = new Zero(1, condition ? effect("yes") : 2, 3);
```

## prints {"mode":"minify"}: code

```
function FunctionCtor(value){this.value=value}out.FunctionCtor=FunctionCtor;out.functionCtor=new FunctionCtor(effect("function-used"),1,effect("function-extra-a"),2,effect("function-extra-b"));class ClassCtor{constructor(value){this.value=value}}out.ClassCtor=ClassCtor;out.classCtor=new ClassCtor(effect("class-used"),1,effect("class-extra-a"),2,effect("class-extra-b"));function Zero(){this.kind="zero"}out.Zero=Zero;out.sequence=new Zero(1,(2,effect("sequence")),3);out.conditional=new Zero(1,condition?effect("yes"):2,3);
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false}: code

```
function FunctionCtor(value){this.value=value}out.FunctionCtor=FunctionCtor,out.functionCtor=new FunctionCtor(effect("function-used"),effect("function-extra-a"),effect("function-extra-b"));class ClassCtor{constructor(value){this.value=value}}out.ClassCtor=ClassCtor,out.classCtor=new ClassCtor(effect("class-used"),effect("class-extra-a"),effect("class-extra-b"));function Zero(){this.kind="zero"}out.Zero=Zero,out.sequence=new Zero(effect("sequence")),out.conditional=new Zero(condition&&effect("yes"));
```

## prints {"mode":"copy"}: code

```
function FunctionCtor(value) {
    this.value = value;
}

out.FunctionCtor = FunctionCtor;
out.functionCtor = new FunctionCtor(
    effect("function-used"),
    1,
    effect("function-extra-a"),
    2,
    effect("function-extra-b")
);

class ClassCtor {
    constructor(value) {
        this.value = value;
    }
}

out.ClassCtor = ClassCtor;
out.classCtor = new ClassCtor(
    effect("class-used"),
    1,
    effect("class-extra-a"),
    2,
    effect("class-extra-b")
);

function Zero() {
    this.kind = "zero";
}

out.Zero = Zero;
out.sequence = new Zero(1, (2, effect("sequence")), 3);
out.conditional = new Zero(1, condition ? effect("yes") : 2, 3);

```
