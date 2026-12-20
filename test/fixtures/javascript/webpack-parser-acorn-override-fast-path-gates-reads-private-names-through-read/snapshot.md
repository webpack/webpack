## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,15|11,15]="ahri" =[16,17] num[18,19] ;[19,20] name[21,24] name[25,26] ([26,27] )[27,28] {[29,30] return[31,37] this[38,42] .[42,43] privateId[43,48|44,48]="ahri" ;[48,49] }[50,51] privateId[52,59|53,59]="b" =[60,61] num[62,63] ;[63,64] privateId[65,70|66,70]="café" =[71,72] num[73,74] ;[74,75] }[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: ClassDeclaration[0,77]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,77]
      body[0]: PropertyDefinition[10,20]
        key: PrivateIdentifier[10,15] name="ahri"
        value: Literal[18,19] value=1 raw="1"
      body[1]: MethodDefinition[21,51] kind="get"
        key: Identifier[25,26] name="v"
        value: FunctionExpression[26,51]
          body: BlockStatement[29,51]
            body: ReturnStatement[31,49]
              argument: MemberExpression[38,48]
                object: ThisExpression[38,42]
                property: PrivateIdentifier[43,48] name="ahri"
      body[2]: PropertyDefinition[52,64]
        key: PrivateIdentifier[52,59] name="b"
        value: Literal[62,63] value=2 raw="2"
      body[3]: PropertyDefinition[65,75]
        key: PrivateIdentifier[65,70] name="café"
        value: Literal[73,74] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
class A {
  #ahri=1;
  get v() {
    return this.#ahri;
  }
  #b=2;
  #café=3;
}
```

## prints {"mode":"minify"}: code

```
class A{#ahri=1;get v(){return this.#ahri}#b=2;#café=3}
```

## parses {"entry":"parse","options":{"ecmaVersion":"latest","sourceType":"script","comments":false,"allowHashBang":false,"allowReturnOutsideFunction":false,"ranges":true}}: estree

```
Program[0,77](body=[ClassDeclaration[0,77](id=Identifier[6,7](name="A") superClass=null body=ClassBody[8,77](body=[PropertyDefinition[10,20](static=false computed=false key=PrivateIdentifier[10,15](name="ahri") value=Literal[18,19](value=1 raw="1")),MethodDefinition[21,51](static=false computed=false key=Identifier[25,26](name="v") kind="get" value=FunctionExpression[26,51](id=null expression=false generator=false async=false params=[] body=BlockStatement[29,51](body=[ReturnStatement[31,49](argument=MemberExpression[38,48](object=ThisExpression[38,42]() property=PrivateIdentifier[43,48](name="ahri") computed=false optional=false))]))),PropertyDefinition[52,64](static=false computed=false key=PrivateIdentifier[52,59](name="b") value=Literal[62,63](value=2 raw="2")),PropertyDefinition[65,75](static=false computed=false key=PrivateIdentifier[65,70](name="café") value=Literal[73,74](value=3 raw="3"))]))] sourceType="script")
```

## prints {"mode":"copy"}: code

```
class A { #ahri = 1; get v() { return this.#ahri; } #\u0062 = 2; #café = 3; }
```
