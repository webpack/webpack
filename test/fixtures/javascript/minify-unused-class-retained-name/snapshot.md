## tokenizes: tokens

```
class[0,5] name[6,14] {[15,16] name[21,27] name[28,33] =[34,35] this[36,40] .[40,41] name[41,45] ([45,46] )[46,47] ;[47,48] }[49,50] class[52,57] name[58,67] extends[68,75] name[76,80] {[81,82] name[87,93] name[94,99] =[100,101] super[102,107] .[107,108] name[108,112] ([112,113] )[113,114] ;[114,115] }[116,117] class[119,124] name[125,138] {[139,140] name[145,151] name[152,157] =[158,159] name[160,173] .[173,174] name[174,178] ([178,179] )[179,180] ;[180,181] }[182,183] class[185,190] name[191,204] {[205,206] name[211,217] {[218,219] name[228,241] .[241,242] name[242,246] ([246,247] )[247,248] ;[248,249] }[254,255] }[256,257] class[259,264] name[265,283] {[284,285] name[290,296] privateId[297,303|298,303]="value" ;[303,304] name[309,315] {[316,317] privateId[326,332|327,332]="value" in[333,335] name[336,345] ([345,346] )[346,347] ;[347,348] }[353,354] }[355,356] class[358,363] name[364,388] {[389,390] name[395,401] privateId[402,408|403,408]="value" ;[408,409] name[414,420] {[421,422] name[431,440] ([440,441] )[441,442] .[442,443] privateId[443,449|444,449]="value" ;[449,450] }[455,456] }[457,458] class[460,465] name[466,489] {[490,491] name[496,502] {[503,504] name[513,518] ([518,519] )[519,520] ;[520,521] name[530,536] ([536,537] )[537,538] ;[538,539] }[544,545] }[546,547] class[549,554] name[555,577] {[578,579] name[584,590] {[591,592] if[601,603] ([604,605] name[605,609] )[609,610] name[611,617] ([617,618] )[618,619] ;[619,620] }[625,626] }[627,628] end=629
```

## parses: tree

```
Program[0,629] sourceType="module"
  body[0]: ClassDeclaration[0,50]
    id: Identifier[6,14] name="KeepThis"
    body: ClassBody[15,50]
      body: PropertyDefinition[21,48] static
        key: Identifier[28,33] name="field"
        value: CallExpression[36,47]
          callee: MemberExpression[36,45]
            object: ThisExpression[36,40]
            property: Identifier[41,45] name="make"
  body[1]: ClassDeclaration[52,117]
    id: Identifier[58,67] name="KeepSuper"
    superClass: Identifier[76,80] name="Base"
    body: ClassBody[81,117]
      body: PropertyDefinition[87,115] static
        key: Identifier[94,99] name="field"
        value: CallExpression[102,114]
          callee: MemberExpression[102,112]
            object: Super[102,107]
            property: Identifier[108,112] name="make"
  body[2]: ClassDeclaration[119,183]
    id: Identifier[125,138] name="KeepSelfValue"
    body: ClassBody[139,183]
      body: PropertyDefinition[145,181] static
        key: Identifier[152,157] name="field"
        value: CallExpression[160,180]
          callee: MemberExpression[160,178]
            object: Identifier[160,173] name="KeepSelfValue"
            property: Identifier[174,178] name="make"
  body[3]: ClassDeclaration[185,257]
    id: Identifier[191,204] name="KeepSelfBlock"
    body: ClassBody[205,257]
      body: StaticBlock[211,255]
        body: ExpressionStatement[228,249]
          expression: CallExpression[228,248]
            callee: MemberExpression[228,246]
              object: Identifier[228,241] name="KeepSelfBlock"
              property: Identifier[242,246] name="make"
  body[4]: ClassDeclaration[259,356]
    id: Identifier[265,283] name="KeepPrivateInBlock"
    body: ClassBody[284,356]
      body[0]: PropertyDefinition[290,304] static
        key: PrivateIdentifier[297,303] name="value"
      body[1]: StaticBlock[309,354]
        body: ExpressionStatement[326,348]
          expression: BinaryExpression[326,347] operator="in"
            left: PrivateIdentifier[326,332] name="value"
            right: CallExpression[336,347]
              callee: Identifier[336,345] name="getObject"
  body[5]: ClassDeclaration[358,458]
    id: Identifier[364,388] name="KeepPrivateAccessInBlock"
    body: ClassBody[389,458]
      body[0]: PropertyDefinition[395,409] static
        key: PrivateIdentifier[402,408] name="value"
      body[1]: StaticBlock[414,456]
        body: ExpressionStatement[431,450]
          expression: MemberExpression[431,449]
            object: CallExpression[431,442]
              callee: Identifier[431,440] name="getObject"
            property: PrivateIdentifier[443,449] name="value"
  body[6]: ClassDeclaration[460,547]
    id: Identifier[466,489] name="KeepMultiStatementBlock"
    body: ClassBody[490,547]
      body: StaticBlock[496,545]
        body[0]: ExpressionStatement[513,521]
          expression: CallExpression[513,520]
            callee: Identifier[513,518] name="first"
        body[1]: ExpressionStatement[530,539]
          expression: CallExpression[530,538]
            callee: Identifier[530,536] name="second"
  body[7]: ClassDeclaration[549,628]
    id: Identifier[555,577] name="KeepNonExpressionBlock"
    body: ClassBody[578,628]
      body: StaticBlock[584,626]
        body: IfStatement[601,620]
          test: Identifier[605,609] name="flag"
          consequent: ExpressionStatement[611,620]
            expression: CallExpression[611,619]
              callee: Identifier[611,617] name="effect"
```

## prints {"mode":"beautify"}: code

```
class KeepThis {
  static field=this.make();
}

class KeepSuper extends Base {
  static field=super.make();
}

class KeepSelfValue {
  static field=KeepSelfValue.make();
}

class KeepSelfBlock {
  static {
    KeepSelfBlock.make();
  }
}

class KeepPrivateInBlock {
  static #value;
  static {
    #value in getObject();
  }
}

class KeepPrivateAccessInBlock {
  static #value;
  static {
    getObject().#value;
  }
}

class KeepMultiStatementBlock {
  static {
    first();
    second();
  }
}

class KeepNonExpressionBlock {
  static {
    if (flag) effect();
  }
}
```

## prints {"mode":"minify"}: code

```
class KeepThis{static field=this.make()}class KeepSuper extends Base{static field=super.make()}class KeepSelfValue{static field=KeepSelfValue.make()}class KeepSelfBlock{static{KeepSelfBlock.make()}}class KeepPrivateInBlock{static#value;static{#value in getObject()}}class KeepPrivateAccessInBlock{static#value;static{getObject().#value}}class KeepMultiStatementBlock{static{first();second()}}class KeepNonExpressionBlock{static{if(flag)effect()}}
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false}: code

```
class KeepThis{static field=this.make()}class KeepSuper extends Base{static field=super.make()}class KeepSelfValue{static field=KeepSelfValue.make()}class KeepSelfBlock{static{KeepSelfBlock.make()}}!class{static#value;static{#value in getObject()}};!class{static#value;static{getObject().#value}};first(),second();!class{static{flag&&effect()}};
```

## prints {"mode":"copy"}: code

```
class KeepThis {
    static field = this.make();
}

class KeepSuper extends Base {
    static field = super.make();
}

class KeepSelfValue {
    static field = KeepSelfValue.make();
}

class KeepSelfBlock {
    static {
        KeepSelfBlock.make();
    }
}

class KeepPrivateInBlock {
    static #value;
    static {
        #value in getObject();
    }
}

class KeepPrivateAccessInBlock {
    static #value;
    static {
        getObject().#value;
    }
}

class KeepMultiStatementBlock {
    static {
        first();
        second();
    }
}

class KeepNonExpressionBlock {
    static {
        if (flag) effect();
    }
}

```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
class KeepThis{static field=this.make()}class KeepSuper extends Base{static field=super.make()}class KeepSelfValue{static field=KeepSelfValue.make()}class KeepSelfBlock{static{KeepSelfBlock.make()}}class KeepPrivateInBlock{static#value;static{#value in getObject()}}class KeepPrivateAccessInBlock{static#value;static{getObject().#value}}class KeepMultiStatementBlock{static{first();second()}}class KeepNonExpressionBlock{static{if(flag)effect()}}
```

## prints {"mode":"minify","compress":{"defaults":false,"toplevel":true},"mangle":false}: code

```
class KeepThis{static field=this.make()}class KeepSuper extends Base{static field=super.make()}class KeepSelfValue{static field=KeepSelfValue.make()}class KeepSelfBlock{static{KeepSelfBlock.make()}}class KeepPrivateInBlock{static#value;static{#value in getObject()}}class KeepPrivateAccessInBlock{static#value;static{getObject().#value}}first(),second();class KeepNonExpressionBlock{static{flag&&effect()}}
```

## prints {"mode":"minify","compress":{"toplevel":true,"keepClassnames":true},"mangle":false}: code

```
class KeepThis{static field=this.make()}class KeepSuper extends Base{static field=super.make()}class KeepSelfValue{static field=KeepSelfValue.make()}class KeepSelfBlock{static{KeepSelfBlock.make()}}class KeepPrivateInBlock{static#value;static{#value in getObject()}}class KeepPrivateAccessInBlock{static#value;static{getObject().#value}}first(),second();class KeepNonExpressionBlock{static{flag&&effect()}}
```

## prints {"mode":"minify","compress":{"toplevel":true,"unused":false},"mangle":false}: code

```
class KeepThis{static field=this.make()}class KeepSuper extends Base{static field=super.make()}class KeepSelfValue{static field=KeepSelfValue.make()}class KeepSelfBlock{static{KeepSelfBlock.make()}}class KeepPrivateInBlock{static#value;static{#value in getObject()}}class KeepPrivateAccessInBlock{static#value;static{getObject().#value}}class KeepMultiStatementBlock{static{first(),second()}}class KeepNonExpressionBlock{static{flag&&effect()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
class KeepThis{static field=this.make()}class KeepSuper extends Base{static field=super.make()}class KeepSelfValue{static field=KeepSelfValue.make()}class KeepSelfBlock{static{KeepSelfBlock.make()}}class KeepPrivateInBlock{static#value;static{#value in getObject()}}class KeepPrivateAccessInBlock{static#value;static{getObject().#value}}class KeepMultiStatementBlock{static{first(),second()}}class KeepNonExpressionBlock{static{flag&&effect()}}
```
