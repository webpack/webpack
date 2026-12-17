## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] =[19,20] comment[25,44|27,44|25,27]// num[49,50] +/-[51,52] comment[57,82|59,82|57,59]// num[87,88] ;[88,89] }[90,91] class[93,98] name[99,100] {[101,102] name[105,125] =[126,127] this[128,132] .[132,133] name[133,138] .[138,139] name[139,157] &&[158,160] this[165,169] .[169,170] name[170,175] .[175,176] name[176,188] ;[188,189] name[195,216] =[217,218] {[219,220] name[221,224] :[224,225] this[226,230] .[230,231] name[231,236] .[236,237] name[237,255] &&[256,258] this[263,267] .[267,268] name[268,273] .[273,274] name[274,286] }[287,288] ;[288,289] name[297,318] =[319,320] string[323,328|324,327]="foo" ;[328,329] }[330,331] end=332
```

## parses: tree

```
Program[0,332] sourceType="module"
  body[0]: ClassDeclaration[0,91]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,91]
      body: PropertyDefinition[12,89]
        key: Identifier[12,18] name="foobar"
        value: BinaryExpression[49,88] operator="+"
          left: Literal[49,50] value=1 raw="1"
          right: Literal[87,88] value=2 raw="2"
  body[1]: ClassDeclaration[93,331]
    id: Identifier[99,100] name="B"
    body: ClassBody[101,331]
      body[0]: PropertyDefinition[105,189]
        key: Identifier[105,125] name="someInstanceProperty"
        value: LogicalExpression[128,188] operator="&&"
          left: MemberExpression[128,157]
            object: MemberExpression[128,138]
              object: ThisExpression[128,132]
              property: Identifier[133,138] name="props"
            property: Identifier[139,157] name="foofoofoofoofoofoo"
          right: MemberExpression[165,188]
            object: MemberExpression[165,175]
              object: ThisExpression[165,169]
              property: Identifier[170,175] name="props"
            property: Identifier[176,188] name="barbarbarbar"
      body[1]: PropertyDefinition[195,289]
        key: Identifier[195,216] name="someInstanceProperty2"
        value: ObjectExpression[219,288]
          properties: Property[221,286] kind="init"
            key: Identifier[221,224] name="foo"
            value: LogicalExpression[226,286] operator="&&"
              left: MemberExpression[226,255]
                object: MemberExpression[226,236]
                  object: ThisExpression[226,230]
                  property: Identifier[231,236] name="props"
                property: Identifier[237,255] name="foofoofoofoofoofoo"
              right: MemberExpression[263,286]
                object: MemberExpression[263,273]
                  object: ThisExpression[263,267]
                  property: Identifier[268,273] name="props"
                property: Identifier[274,286] name="barbarbarbar"
      body[2]: PropertyDefinition[297,329]
        key: Identifier[297,318] name="someInstanceProperty3"
        value: Literal[323,328] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
class A {
  foobar=1 + 2;
}

class B {
  someInstanceProperty=this.props.foofoofoofoofoofoo && this.props.barbarbarbar;
  someInstanceProperty2={
    foo: this.props.foofoofoofoofoofoo && this.props.barbarbarbar,
  };
  someInstanceProperty3="foo";
}
```

## prints {"mode":"minify"}: code

```
class A{foobar=1+2}class B{someInstanceProperty=this.props.foofoofoofoofoofoo&&this.props.barbarbarbar;someInstanceProperty2={foo:this.props.foofoofoofoofoofoo&&this.props.barbarbarbar};someInstanceProperty3="foo"}
```

## prints {"mode":"copy"}: code

```
class A {
  foobar =
    // comment to break
    1 +
    // comment to break again
    2;
}

class B {
  someInstanceProperty = this.props.foofoofoofoofoofoo &&
    this.props.barbarbarbar;
  
  someInstanceProperty2 = { foo: this.props.foofoofoofoofoofoo &&
    this.props.barbarbarbar };
  
    someInstanceProperty3 =
  "foo";
}

```
