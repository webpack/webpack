## blanks: code

```
class Outer {
	#Base = Object;
	method() {
		;                                    
		;                                     
		;                                    
		;                                          
		;                                                   
		;                                                    
		return this.#Base;
	}
}
const after = new Outer();

```

## writes TypeScript's nodes: tree

```
Program[0,374] sourceType="module"
  body[0]: ClassDeclaration[0,346]
    id: Identifier[6,11] name="Outer"
    body: ClassBody[12,346]
      body[0]: PropertyDefinition[15,30]
        key: PrivateIdentifier[15,20] name="Base"
        value: Identifier[23,29] name="Object"
      body[1]: MethodDefinition[32,344] kind="method"
        key: Identifier[32,38] name="method"
        value: FunctionExpression[38,344]
          body: BlockStatement[41,344]
            body[0]: ClassDeclaration[45,82] declare
              id: Identifier[59,60] name="A"
              superClass: MemberExpression[69,79]
                object: ThisExpression[69,73]
                property: PrivateIdentifier[74,79] name="Base"
              body: ClassBody[80,82]
            body[1]: ClassDeclaration[85,123] declare
              id: Identifier[99,100] name="B"
              superClass: ChainExpression[109,120]
                expression: MemberExpression[109,120] optional
                  object: ThisExpression[109,113]
                  property: PrivateIdentifier[115,120] name="Base"
              body: ClassBody[121,123]
            body[2]: ClassDeclaration[126,163] declare
              id: Identifier[140,141] name="C"
              superClass: MetaProperty[150,160]
                meta: Identifier[150,153] name="new"
                property: Identifier[154,160] name="target"
              body: ClassBody[161,163]
            body[3]: ClassDeclaration[166,209] declare
              id: Identifier[180,181] name="D"
              superClass: NewExpression[190,206]
                callee: MetaProperty[194,204]
                  meta: Identifier[194,197] name="new"
                  property: Identifier[198,204] name="target"
              body: ClassBody[207,209]
            body[4]: ClassDeclaration[212,264] declare
              id: Identifier[226,227] name="E"
              superClass: ClassExpression[236,261]
                implements: TSClassImplements[253,258]
                  expression: Identifier[253,258] name="Shape"
                body: ClassBody[259,261]
              body: ClassBody[262,264]
            body[5]: ClassDeclaration[267,320] declare
              id: Identifier[281,282] name="F"
              superClass: NewExpression[291,317]
                callee: ClassExpression[295,315]
                  id: Identifier[301,302] name="X"
                  superClass: Identifier[311,312] name="Y"
                  body: ClassBody[313,315]
              body: ClassBody[318,320]
            body[6]: ReturnStatement[323,341]
              argument: MemberExpression[330,340]
                object: ThisExpression[330,334]
                property: PrivateIdentifier[335,340] name="Base"
  body[1]: VariableDeclaration[347,373] kind="const"
    declarations: VariableDeclarator[353,372]
      id: Identifier[353,358] name="after"
      init: NewExpression[361,372]
        callee: Identifier[365,370] name="Outer"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Outer {
  #Base = Object;
  method() {
    declare class A extends this.#Base {}
    declare class B extends (this?.#Base) {}
    declare class C extends (new.target) {}
    declare class D extends (new new.target()) {}
    declare class E extends class implements Shape {} {}
    declare class F extends (new class X extends Y {}()) {}
    return this.#Base;
  }
}
const after = new Outer();
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Outer{#Base=Object;method(){declare class A extends this.#Base{}declare class B extends(this?.#Base){}declare class C extends(new.target){}declare class D extends(new new.target){}declare class E extends class implements Shape{}{}declare class F extends(new class X extends Y{}){}return this.#Base}}const after=new Outer;
```

## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] privateId[15,20|16,20]="Base" =[21,22] name[23,29] ;[29,30] name[32,38] ([38,39] )[39,40] {[41,42] ;[45,46] ;[85,86] ;[126,127] ;[166,167] ;[212,213] ;[267,268] return[323,329] this[330,334] .[334,335] privateId[335,340|336,340]="Base" ;[340,341] }[343,344] }[345,346] const[347,352] name[353,358] =[359,360] new[361,364] name[365,370] ([370,371] )[371,372] ;[372,373] end=374
```

## parses: tree

```
Program[0,374] sourceType="module"
  body[0]: ClassDeclaration[0,346]
    id: Identifier[6,11] name="Outer"
    body: ClassBody[12,346]
      body[0]: PropertyDefinition[15,30]
        key: PrivateIdentifier[15,20] name="Base"
        value: Identifier[23,29] name="Object"
      body[1]: MethodDefinition[32,344] kind="method"
        key: Identifier[32,38] name="method"
        value: FunctionExpression[38,344]
          body: BlockStatement[41,344]
            body: ReturnStatement[323,341]
              argument: MemberExpression[330,340]
                object: ThisExpression[330,334]
                property: PrivateIdentifier[335,340] name="Base"
  body[1]: VariableDeclaration[347,373] kind="const"
    declarations: VariableDeclarator[353,372]
      id: Identifier[353,358] name="after"
      init: NewExpression[361,372]
        callee: Identifier[365,370] name="Outer"
```

## prints {"mode":"beautify"}: code

```
class Outer {
  #Base=Object;
  method() {
    return this.#Base;
  }
}
const after = new Outer();
```

## prints {"mode":"minify"}: code

```
class Outer{#Base=Object;method(){return this.#Base}}const after=new Outer;
```

## prints {"mode":"copy"}: code

```
class Outer {
	#Base = Object;
	method() {
		;                                    
		;                                     
		;                                    
		;                                          
		;                                                   
		;                                                    
		return this.#Base;
	}
}
const after = new Outer();

```
