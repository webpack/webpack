## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] privateId[19,21|20,21]="x" =[22,23] num[24,26] ;[26,27] name[30,36] name[37,38] ;[38,39] name[42,48] {[49,50] try[55,58] {[59,60] this[67,71] .[71,72] name[72,73] =[74,75] name[76,91] ([91,92] this[92,96] .[96,97] privateId[97,99|98,99]="x" )[99,100] ;[100,101] }[106,107] catch[108,113] {[114,115] this[122,126] .[126,127] name[127,128] =[129,130] string[131,140|132,139]="unknown" ;[140,141] }[146,147] }[150,151] }[152,153] class[157,162] name[163,166] {[167,168] name[171,177] {[178,179] }[179,180] }[181,182] class[186,191] name[192,194] {[195,196] name[199,205] {[206,207] name[212,215] ;[215,216] }[219,220] }[221,222] class[226,231] name[232,234] {[235,236] name[239,245] {[246,247] name[252,255] ;[255,256] name[261,264] ;[264,265] }[268,269] }[270,271] end=274
```

## parses: tree

```
Program[0,274] sourceType="module"
  body[0]: ClassDeclaration[0,153]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,153]
      body[0]: PropertyDefinition[12,27] static
        key: PrivateIdentifier[19,21] name="x"
        value: Literal[24,26] value=42 raw="42"
      body[1]: PropertyDefinition[30,39] static
        key: Identifier[37,38] name="y"
      body[2]: StaticBlock[42,151]
        body: TryStatement[55,147]
          block: BlockStatement[59,107]
            body: ExpressionStatement[67,101]
              expression: AssignmentExpression[67,100] operator="="
                left: MemberExpression[67,73]
                  object: ThisExpression[67,71]
                  property: Identifier[72,73] name="y"
                right: CallExpression[76,100]
                  callee: Identifier[76,91] name="doSomethingWith"
                  arguments: MemberExpression[92,99]
                    object: ThisExpression[92,96]
                    property: PrivateIdentifier[97,99] name="x"
          handler: CatchClause[108,147]
            body: BlockStatement[114,147]
              body: ExpressionStatement[122,141]
                expression: AssignmentExpression[122,140] operator="="
                  left: MemberExpression[122,128]
                    object: ThisExpression[122,126]
                    property: Identifier[127,128] name="y"
                  right: Literal[131,140] value="unknown" raw="\"unknown\""
  body[1]: ClassDeclaration[157,182]
    id: Identifier[163,166] name="Foo"
    body: ClassBody[167,182]
      body: StaticBlock[171,180]
  body[2]: ClassDeclaration[186,222]
    id: Identifier[192,194] name="A1"
    body: ClassBody[195,222]
      body: StaticBlock[199,220]
        body: ExpressionStatement[212,216]
          expression: Identifier[212,215] name="foo"
  body[3]: ClassDeclaration[226,271]
    id: Identifier[232,234] name="A2"
    body: ClassBody[235,271]
      body: StaticBlock[239,269]
        body[0]: ExpressionStatement[252,256]
          expression: Identifier[252,255] name="foo"
        body[1]: ExpressionStatement[261,265]
          expression: Identifier[261,264] name="bar"
```

## prints {"mode":"beautify"}: code

```
class C {
  static #x=42;
  static y;
  static {
    try {
      this.y = doSomethingWith(this.#x);
    } catch {
      this.y = "unknown";
    }
  }
}

class Foo {
  static {}
}

class A1 {
  static {
    foo;
  }
}

class A2 {
  static {
    foo;
    bar;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static#x=42;static y;static{try{this.y=doSomethingWith(this.#x)}catch{this.y="unknown"}}}class Foo{static{}}class A1{static{foo}}class A2{static{foo;bar}}
```

## prints {"mode":"copy"}: code

```
class C {
  static #x = 42;
  static y;
  static {
    try {
      this.y = doSomethingWith(this.#x);
    } catch {
      this.y = "unknown";
    }
  }
}
  
class Foo {
  static {}
}
  
class A1 {
  static {
    foo;
  }
}
  
class A2 {
  static {
    foo;
    bar;
  }
}
  
```
