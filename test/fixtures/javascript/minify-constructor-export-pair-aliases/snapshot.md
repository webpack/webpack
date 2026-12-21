## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] name[24,29] )[29,30] {[31,32] this[37,41] .[41,42] name[42,47] =[48,49] name[50,55] ;[55,56] }[57,58] var[60,63] name[64,77] =[78,79] name[80,94] ;[94,95] name[96,99] .[99,100] name[100,113] =[114,115] name[116,129] ;[129,130] name[131,134] .[134,135] name[135,148] =[149,150] new[151,154] name[155,168] ([168,169] num[169,170] ,[170,171] num[172,173] ,[173,174] num[175,176] )[176,177] ;[177,178] class[180,185] name[186,197] {[198,199] name[204,215] ([215,216] name[216,221] )[221,222] {[223,224] this[233,237] .[237,238] name[238,243] =[244,245] name[246,251] ;[251,252] }[257,258] }[259,260] var[262,265] name[266,276] =[277,278] name[279,290] ;[290,291] name[292,295] .[295,296] name[296,306] =[307,308] name[309,319] ;[319,320] name[321,324] .[324,325] name[325,335] =[336,337] new[338,341] name[342,352] ([352,353] num[353,354] ,[354,355] num[356,357] ,[357,358] num[359,360] )[360,361] ;[361,362] var[364,367] {[368,369] name[370,386] }[387,388] =[389,390] name[391,403] ;[403,404] name[405,408] .[408,409] name[409,425] =[426,427] name[428,444] ;[444,445] name[446,449] .[449,450] name[450,462] =[463,464] new[465,468] name[469,485] ([485,486] num[486,487] ,[487,488] num[489,490] ,[490,491] num[492,493] )[493,494] ;[494,495] end=496
```

## parses: tree

```
Program[0,496] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,23] name="FunctionTarget"
    params: Identifier[24,29] name="value"
    body: BlockStatement[31,58]
      body: ExpressionStatement[37,56]
        expression: AssignmentExpression[37,55] operator="="
          left: MemberExpression[37,47]
            object: ThisExpression[37,41]
            property: Identifier[42,47] name="value"
          right: Identifier[50,55] name="value"
  body[1]: VariableDeclaration[60,95] kind="var"
    declarations: VariableDeclarator[64,94]
      id: Identifier[64,77] name="FunctionAlias"
      init: Identifier[80,94] name="FunctionTarget"
  body[2]: ExpressionStatement[96,130]
    expression: AssignmentExpression[96,129] operator="="
      left: MemberExpression[96,113]
        object: Identifier[96,99] name="out"
        property: Identifier[100,113] name="FunctionAlias"
      right: Identifier[116,129] name="FunctionAlias"
  body[3]: ExpressionStatement[131,178]
    expression: AssignmentExpression[131,177] operator="="
      left: MemberExpression[131,148]
        object: Identifier[131,134] name="out"
        property: Identifier[135,148] name="functionAlias"
      right: NewExpression[151,177]
        callee: Identifier[155,168] name="FunctionAlias"
        arguments[0]: Literal[169,170] value=1 raw="1"
        arguments[1]: Literal[172,173] value=2 raw="2"
        arguments[2]: Literal[175,176] value=3 raw="3"
  body[4]: ClassDeclaration[180,260]
    id: Identifier[186,197] name="ClassTarget"
    body: ClassBody[198,260]
      body: MethodDefinition[204,258] kind="constructor"
        key: Identifier[204,215] name="constructor"
        value: FunctionExpression[215,258]
          params: Identifier[216,221] name="value"
          body: BlockStatement[223,258]
            body: ExpressionStatement[233,252]
              expression: AssignmentExpression[233,251] operator="="
                left: MemberExpression[233,243]
                  object: ThisExpression[233,237]
                  property: Identifier[238,243] name="value"
                right: Identifier[246,251] name="value"
  body[5]: VariableDeclaration[262,291] kind="var"
    declarations: VariableDeclarator[266,290]
      id: Identifier[266,276] name="ClassAlias"
      init: Identifier[279,290] name="ClassTarget"
  body[6]: ExpressionStatement[292,320]
    expression: AssignmentExpression[292,319] operator="="
      left: MemberExpression[292,306]
        object: Identifier[292,295] name="out"
        property: Identifier[296,306] name="ClassAlias"
      right: Identifier[309,319] name="ClassAlias"
  body[7]: ExpressionStatement[321,362]
    expression: AssignmentExpression[321,361] operator="="
      left: MemberExpression[321,335]
        object: Identifier[321,324] name="out"
        property: Identifier[325,335] name="classAlias"
      right: NewExpression[338,361]
        callee: Identifier[342,352] name="ClassAlias"
        arguments[0]: Literal[353,354] value=1 raw="1"
        arguments[1]: Literal[356,357] value=2 raw="2"
        arguments[2]: Literal[359,360] value=3 raw="3"
  body[8]: VariableDeclaration[364,404] kind="var"
    declarations: VariableDeclarator[368,403]
      id: ObjectPattern[368,388]
        properties: Property[370,386] shorthand kind="init"
          key: Identifier[370,386] name="DestructuredCtor"
          value: Identifier[370,386] name="DestructuredCtor"
      init: Identifier[391,403] name="constructors"
  body[9]: ExpressionStatement[405,445]
    expression: AssignmentExpression[405,444] operator="="
      left: MemberExpression[405,425]
        object: Identifier[405,408] name="out"
        property: Identifier[409,425] name="DestructuredCtor"
      right: Identifier[428,444] name="DestructuredCtor"
  body[10]: ExpressionStatement[446,495]
    expression: AssignmentExpression[446,494] operator="="
      left: MemberExpression[446,462]
        object: Identifier[446,449] name="out"
        property: Identifier[450,462] name="destructured"
      right: NewExpression[465,494]
        callee: Identifier[469,485] name="DestructuredCtor"
        arguments[0]: Literal[486,487] value=1 raw="1"
        arguments[1]: Literal[489,490] value=2 raw="2"
        arguments[2]: Literal[492,493] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function FunctionTarget(value) {
  this.value = value;
}

var FunctionAlias = FunctionTarget;
out.FunctionAlias = FunctionAlias;
out.functionAlias = new FunctionAlias(1, 2, 3);

class ClassTarget {
  constructor(value) {
    this.value = value;
  }
}

var ClassAlias = ClassTarget;
out.ClassAlias = ClassAlias;
out.classAlias = new ClassAlias(1, 2, 3);

var { DestructuredCtor } = constructors;
out.DestructuredCtor = DestructuredCtor;
out.destructured = new DestructuredCtor(1, 2, 3);
```

## prints {"mode":"minify"}: code

```
function FunctionTarget(value){this.value=value}var FunctionAlias=FunctionTarget;out.FunctionAlias=FunctionAlias;out.functionAlias=new FunctionAlias(1,2,3);class ClassTarget{constructor(value){this.value=value}}var ClassAlias=ClassTarget;out.ClassAlias=ClassAlias;out.classAlias=new ClassAlias(1,2,3);var{DestructuredCtor}=constructors;out.DestructuredCtor=DestructuredCtor;out.destructured=new DestructuredCtor(1,2,3);
```

## prints {"mode":"minify","compress":{"defaults":true,"unused":true,"reduce_vars":false,"passes":10},"mangle":false}: code

```
function FunctionTarget(value){this.value=value}var FunctionAlias=FunctionTarget;out.FunctionAlias=FunctionAlias;out.functionAlias=new FunctionAlias(1,2,3);class ClassTarget{constructor(value){this.value=value}}var ClassAlias=ClassTarget;out.ClassAlias=ClassAlias;out.classAlias=new ClassAlias(1,2,3);var{DestructuredCtor}=constructors;out.DestructuredCtor=DestructuredCtor;out.destructured=new DestructuredCtor(1,2,3);
```

## prints {"mode":"copy"}: code

```
function FunctionTarget(value) {
    this.value = value;
}

var FunctionAlias = FunctionTarget;
out.FunctionAlias = FunctionAlias;
out.functionAlias = new FunctionAlias(1, 2, 3);

class ClassTarget {
    constructor(value) {
        this.value = value;
    }
}

var ClassAlias = ClassTarget;
out.ClassAlias = ClassAlias;
out.classAlias = new ClassAlias(1, 2, 3);

var { DestructuredCtor } = constructors;
out.DestructuredCtor = DestructuredCtor;
out.destructured = new DestructuredCtor(1, 2, 3);

```
