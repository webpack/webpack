## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] name[25,32] .[32,33] name[33,36] ([36,37] new[37,40] name[41,46] ([46,47] )[47,48] .[48,49] name[49,53] ([53,54] )[54,55] .[55,56] name[56,67] ==/!=/===/!==[68,71] name[72,77] )[77,78] ;[78,79] }[80,81] class[82,87] name[88,91] {[92,93] name[95,99] ([99,100] )[100,101] {[102,103] return[106,112] new[113,116] name[117,120] ([120,121] )[121,122] ;[122,123] }[125,126] }[127,128] name[129,134] ([134,135] name[135,138] )[138,139] ;[139,140] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: FunctionDeclaration[0,81]
    id: Identifier[9,14] name="check"
    params: Identifier[15,20] name="Class"
    body: BlockStatement[22,81]
      body: ExpressionStatement[25,79]
        expression: CallExpression[25,78]
          callee: MemberExpression[25,36]
            object: Identifier[25,32] name="console"
            property: Identifier[33,36] name="log"
          arguments: BinaryExpression[37,77] operator="==="
            left: MemberExpression[37,67]
              object: CallExpression[37,55]
                callee: MemberExpression[37,53]
                  object: NewExpression[37,48]
                    callee: Identifier[41,46] name="Class"
                  property: Identifier[49,53] name="next"
              property: Identifier[56,67] name="constructor"
            right: Identifier[72,77] name="Class"
  body[1]: ClassDeclaration[82,128]
    id: Identifier[88,91] name="Foo"
    body: ClassBody[92,128]
      body: MethodDefinition[95,126] kind="method"
        key: Identifier[95,99] name="next"
        value: FunctionExpression[99,126]
          body: BlockStatement[102,126]
            body: ReturnStatement[106,123]
              argument: NewExpression[113,122]
                callee: Identifier[117,120] name="Foo"
  body[2]: ExpressionStatement[129,140]
    expression: CallExpression[129,139]
      callee: Identifier[129,134] name="check"
      arguments: Identifier[135,138] name="Foo"
```

## prints {"mode":"beautify"}: code

```
function check(Class) {
  console.log((new Class()).next().constructor === Class);
}
class Foo {
  next() {
    return new Foo();
  }
}
check(Foo);
```

## prints {"mode":"minify"}: code

```
function check(Class){console.log((new Class).next().constructor===Class)}class Foo{next(){return new Foo}}check(Foo);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
!function(Class){console.log((new Class).next().constructor===Class)}(class Foo{next(){return new Foo}});
```

## prints {"mode":"copy"}: code

```
function check(Class) {
	console.log(new Class().next().constructor === Class);
}
class Foo {
	next() {
		return new Foo();
	}
}
check(Foo);

```
