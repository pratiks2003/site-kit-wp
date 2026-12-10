/**
 * Site Goals test utilities tests.
 *
 * Site Kit by Google, Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/**
 * Internal dependencies
 */
import {
	conversionInsightsEndpoint,
	conversionInsightsFeedbackEndpoint,
} from './test-utils';

describe( 'conversionInsightsEndpoint', () => {
	it( 'matches a request to the conversion-insights datapoint', () => {
		expect(
			conversionInsightsEndpoint.test(
				'https://example.com/wp-json/google-site-kit/v1/modules/analytics-4/data/conversion-insights'
			)
		).toBe( true );
	} );

	it( 'matches a request to the conversion-insights datapoint with a query string', () => {
		expect(
			conversionInsightsEndpoint.test(
				'https://example.com/wp-json/google-site-kit/v1/modules/analytics-4/data/conversion-insights?goalType=lead'
			)
		).toBe( true );
	} );

	it( 'does not match a request to the conversion-insights-feedback datapoint', () => {
		expect(
			conversionInsightsEndpoint.test(
				'https://example.com/wp-json/google-site-kit/v1/modules/analytics-4/data/conversion-insights-feedback'
			)
		).toBe( false );
	} );

	it( 'does not match a request to the conversion-insights-feedback datapoint with a query string', () => {
		expect(
			conversionInsightsEndpoint.test(
				'https://example.com/wp-json/google-site-kit/v1/modules/analytics-4/data/conversion-insights-feedback?goalType=lead'
			)
		).toBe( false );
	} );
} );

describe( 'conversionInsightsFeedbackEndpoint', () => {
	it( 'matches a request to the conversion-insights-feedback datapoint', () => {
		expect(
			conversionInsightsFeedbackEndpoint.test(
				'https://example.com/wp-json/google-site-kit/v1/modules/analytics-4/data/conversion-insights-feedback'
			)
		).toBe( true );
	} );

	it( 'does not match a request to the conversion-insights datapoint', () => {
		expect(
			conversionInsightsFeedbackEndpoint.test(
				'https://example.com/wp-json/google-site-kit/v1/modules/analytics-4/data/conversion-insights'
			)
		).toBe( false );
	} );

	it( 'does not match a request to the conversion-insights datapoint with a query string', () => {
		expect(
			conversionInsightsFeedbackEndpoint.test(
				'https://example.com/wp-json/google-site-kit/v1/modules/analytics-4/data/conversion-insights?goalType=lead'
			)
		).toBe( false );
	} );
} );
