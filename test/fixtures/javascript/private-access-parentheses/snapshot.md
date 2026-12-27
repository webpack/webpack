## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[11,13|12,13]="x" ;[13,14] name[16,17] ([17,18] )[18,19] {[20,21] ([24,25] {[25,26] name[27,28] :[28,29] num[30,31] }[32,33] )[33,34] .[34,35] privateId[35,37|36,37]="x" =[38,39] num[40,41] ;[41,42] ([45,46] function[46,54] ([55,56] )[56,57] {[58,59] }[59,60] )[60,61] .[61,62] privateId[62,64|63,64]="x" =[65,66] num[67,68] ;[68,69] ([72,73] class[73,78] {[79,80] }[80,81] )[81,82] .[82,83] privateId[83,85|84,85]="x" =[86,87] num[88,89] ;[89,90] return[93,99] ([100,101] )[101,102] =>[103,105] ([106,107] {[107,108] name[109,110] :[110,111] num[112,113] }[114,115] )[115,116] .[116,117] privateId[117,119|118,119]="x" ;[119,120] }[122,123] }[124,125] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body: ClassDeclaration[0,125]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,125]
      body[0]: PropertyDefinition[11,14]
        key: PrivateIdentifier[11,13] name="x"
      body[1]: MethodDefinition[16,123] kind="method"
        key: Identifier[16,17] name="m"
        value: FunctionExpression[17,123]
          body: BlockStatement[20,123]
            body[0]: ExpressionStatement[24,42]
              expression: AssignmentExpression[24,41] operator="="
                left: MemberExpression[24,37]
                  object: ObjectExpression[25,33]
                    properties: Property[27,31] kind="init"
                      key: Identifier[27,28] name="a"
                      value: Literal[30,31] value=1 raw="1"
                  property: PrivateIdentifier[35,37] name="x"
                right: Literal[40,41] value=2 raw="2"
            body[1]: ExpressionStatement[45,69]
              expression: AssignmentExpression[45,68] operator="="
                left: MemberExpression[45,64]
                  object: FunctionExpression[46,60]
                    body: BlockStatement[58,60]
                  property: PrivateIdentifier[62,64] name="x"
                right: Literal[67,68] value=2 raw="2"
            body[2]: ExpressionStatement[72,90]
              expression: AssignmentExpression[72,89] operator="="
                left: MemberExpression[72,85]
                  object: ClassExpression[73,81]
                    body: ClassBody[79,81]
                  property: PrivateIdentifier[83,85] name="x"
                right: Literal[88,89] value=2 raw="2"
            body[3]: ReturnStatement[93,120]
              argument: ArrowFunctionExpression[100,119] expression
                body: MemberExpression[106,119]
                  object: ObjectExpression[107,115]
                    properties: Property[109,113] kind="init"
                      key: Identifier[109,110] name="a"
                      value: Literal[112,113] value=1 raw="1"
                  property: PrivateIdentifier[117,119] name="x"
```

## prints {"mode":"beautify"}: code

```
class C {
  #x;
  m() {
    ({ a: 1 }).#x = 2;
    (function () {}).#x = 2;
    (class {}).#x = 2;
    return () => ({ a: 1 }.#x);
  }
}
```

## prints {"mode":"minify"}: code

```
class C{#x;m(){({a:1}).#x=2;(function(){}).#x=2;(class{}).#x=2;return()=>({a:1}.#x)}}
```

## prints {"mode":"copy"}: code

```
class C {
	#x;
	m() {
		({ a: 1 }).#x = 2;
		(function () {}).#x = 2;
		(class {}).#x = 2;
		return () => ({ a: 1 }).#x;
	}
}

```
