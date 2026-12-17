.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1341 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1341 demo

grafico:
	./bin/ara1341 grafico > assets/grafico.svg

serve:
	./bin/ara1341 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1341 grafico > /tmp/ara1341-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1341-grafico-check.svg
	./bin/ara1341 demo > /dev/null
	./bin/ara1341 recommend exemplo/pedido.json > /dev/null
	./bin/ara1341 catalog > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
